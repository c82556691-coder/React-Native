import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useCart } from '../contexts/CartContext';

interface CheckoutScreenProps {
  navigation: any;
}

export default function CheckoutScreen({ navigation }: CheckoutScreenProps) {
  const { items, getTotalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  
  // Datos de envío
  const [shippingData, setShippingData] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  });

  // Datos de pago
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });

  const handleInputChange = (section: 'shipping' | 'payment', field: string, value: string) => {
    if (section === 'shipping') {
      setShippingData(prev => ({ ...prev, [field]: value }));
    } else {
      setPaymentData(prev => ({ ...prev, [field]: value }));
    }
  };

  const validateForm = () => {
    // Validar datos de envío
    const shippingFields = Object.values(shippingData);
    if (shippingFields.some(field => !field.trim())) {
      Alert.alert('Error', 'Por favor completa todos los datos de envío');
      return false;
    }

    // Validar datos de pago
    const paymentFields = Object.values(paymentData);
    if (paymentFields.some(field => !field.trim())) {
      Alert.alert('Error', 'Por favor completa todos los datos de pago');
      return false;
    }

    // Validar formato de tarjeta
    if (paymentData.cardNumber.length < 16) {
      Alert.alert('Error', 'Número de tarjeta inválido');
      return false;
    }

    if (paymentData.cvv.length < 3) {
      Alert.alert('Error', 'CVV inválido');
      return false;
    }

    return true;
  };

  const processPayment = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simular éxito del pago
      const success = Math.random() > 0.1; // 90% de éxito

      if (success) {
        clearCart();
        
        Alert.alert(
          '¡Compra Finalizada!',
          `Tu pedido ha sido procesado exitosamente.\n\nTotal: $${getTotalPrice().toFixed(2)}\n\n¿Deseas seguir comprando?`,
          [
            {
              text: 'Seguir Comprando',
              onPress: () => navigation.navigate('Products')
            },
            {
              text: 'Ver Mis Pedidos',
              onPress: () => navigation.navigate('Orders')
            }
          ]
        );
      } else {
        Alert.alert(
          'Error en el Pago',
          'Hubo un problema procesando tu pago. Por favor verifica tus datos e intenta nuevamente.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error procesando el pago');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Finalizar Compra</Text>
      </View>

      {/* Resumen del pedido */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resumen del Pedido</Text>
        {items.map(item => (
          <View key={item.id} style={styles.orderItem}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDetails}>
              {item.quantity} x ${item.price} = ${(item.quantity * item.price).toFixed(2)}
            </Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>${getTotalPrice().toFixed(2)}</Text>
        </View>
      </View>

      {/* Datos de envío */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Datos de Envío</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Nombre completo"
          value={shippingData.fullName}
          onChangeText={(value) => handleInputChange('shipping', 'fullName', value)}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Dirección completa"
          value={shippingData.address}
          onChangeText={(value) => handleInputChange('shipping', 'address', value)}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Ciudad"
          value={shippingData.city}
          onChangeText={(value) => handleInputChange('shipping', 'city', value)}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Código postal"
          value={shippingData.postalCode}
          onChangeText={(value) => handleInputChange('shipping', 'postalCode', value)}
          keyboardType="numeric"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Teléfono"
          value={shippingData.phone}
          onChangeText={(value) => handleInputChange('shipping', 'phone', value)}
          keyboardType="phone-pad"
        />
      </View>

      {/* Datos de pago */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Datos de Pago</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Número de tarjeta"
          value={paymentData.cardNumber}
          onChangeText={(value) => handleInputChange('payment', 'cardNumber', value.replace(/\s/g, ''))}
          keyboardType="numeric"
          maxLength={16}
        />
        
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="MM/AA"
            value={paymentData.expiryDate}
            onChangeText={(value) => handleInputChange('payment', 'expiryDate', value)}
            maxLength={5}
          />
          
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="CVV"
            value={paymentData.cvv}
            onChangeText={(value) => handleInputChange('payment', 'cvv', value)}
            keyboardType="numeric"
            maxLength={4}
            secureTextEntry
          />
        </View>
        
        <TextInput
          style={styles.input}
          placeholder="Nombre en la tarjeta"
          value={paymentData.cardName}
          onChangeText={(value) => handleInputChange('payment', 'cardName', value)}
        />
      </View>

      {/* Botón de pago */}
      <View style={styles.paymentSection}>
        <TouchableOpacity
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={processPayment}
          disabled={loading}
        >
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color="white" />
              <Text style={styles.payButtonText}>Procesando...</Text>
            </View>
          ) : (
            <Text style={styles.payButtonText}>
              Pagar ${getTotalPrice().toFixed(2)}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  itemDetails: {
    fontSize: 14,
    color: '#666',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: '#007AFF',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    flex: 0.48,
  },
  paymentSection: {
    padding: 20,
  },
  payButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  payButtonDisabled: {
    backgroundColor: '#ccc',
  },
  payButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});