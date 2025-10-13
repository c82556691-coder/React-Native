import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank';
  title: string;
  details: string;
  lastFour?: string;
  isDefault: boolean;
}

export default function PaymentMethodsScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      title: 'Visa Principal',
      details: 'Tarjeta de débito',
      lastFour: '4532',
      isDefault: true,
    },
    {
      id: '2',
      type: 'card',
      title: 'Mastercard',
      details: 'Tarjeta de crédito',
      lastFour: '8901',
      isDefault: false,
    },
  ]);

  const [newPayment, setNewPayment] = useState({
    type: 'card' as 'card' | 'paypal' | 'bank',
    title: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card': return '💳';
      case 'paypal': return '🅿️';
      case 'bank': return '🏦';
      default: return '💳';
    }
  };

  const handleAddPayment = async () => {
    if (!newPayment.title || !newPayment.cardNumber || !newPayment.cardName) {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios');
      return;
    }

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const payment: PaymentMethod = {
        id: Date.now().toString(),
        type: newPayment.type,
        title: newPayment.title,
        details: newPayment.type === 'card' ? 'Tarjeta' : 'Método de pago',
        lastFour: newPayment.cardNumber.slice(-4),
        isDefault: paymentMethods.length === 0,
      };
      
      setPaymentMethods(prev => [...prev, payment]);
      setNewPayment({
        type: 'card',
        title: '',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardName: '',
      });
      setShowAddForm(false);
      
      Alert.alert('✅ Método Agregado', 'El método de pago ha sido guardado correctamente.');
    } catch (error) {
      Alert.alert('Error', 'No se pudo agregar el método de pago');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePayment = (id: string) => {
    Alert.alert(
      'Eliminar Método de Pago',
      '¿Estás seguro de que quieres eliminar este método de pago?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setPaymentMethods(prev => prev.filter(payment => payment.id !== id));
          }
        }
      ]
    );
  };

  const handleSetDefault = (id: string) => {
    setPaymentMethods(prev => prev.map(payment => ({
      ...payment,
      isDefault: payment.id === id
    })));
  };

  const renderPaymentMethod = (payment: PaymentMethod) => (
    <Card key={payment.id} style={styles.paymentCard}>
      <View style={styles.paymentHeader}>
        <View style={styles.paymentInfo}>
          <Text style={styles.paymentIcon}>{getPaymentIcon(payment.type)}</Text>
          <View>
            <Text style={styles.paymentTitle}>{payment.title}</Text>
            <Text style={styles.paymentDetails}>
              {payment.details} {payment.lastFour && `•••• ${payment.lastFour}`}
            </Text>
          </View>
        </View>
        {payment.isDefault && (
          <View style={styles.defaultBadge}>
            <Text style={styles.defaultText}>Por defecto</Text>
          </View>
        )}
      </View>
      
      <View style={styles.paymentActions}>
        {!payment.isDefault && (
          <Button
            title="Hacer por defecto"
            onPress={() => handleSetDefault(payment.id)}
            variant="outline"
            size="small"
            style={styles.actionButton}
          />
        )}
        <Button
          title="Eliminar"
          onPress={() => handleDeletePayment(payment.id)}
          variant="outline"
          size="small"
          style={[styles.actionButton, styles.deleteButton]}
          textStyle={styles.deleteButtonText}
        />
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={styles.header}
      >
        <Animated.View entering={FadeInUp} style={styles.headerContent}>
          <Button
            title="← Volver"
            onPress={() => router.back()}
            variant="ghost"
            style={styles.backButton}
            textStyle={styles.backButtonText}
          />
          <Text style={styles.headerTitle}>💳 Métodos de Pago</Text>
          <Text style={styles.headerSubtitle}>
            Administra tus métodos de pago
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Lista de métodos de pago */}
        <Animated.View entering={FadeInDown.delay(200)}>
          {paymentMethods.map(renderPaymentMethod)}
        </Animated.View>

        {/* Botón para agregar nuevo método */}
        {!showAddForm && (
          <Animated.View entering={FadeInDown.delay(400)}>
            <Button
              title="+ Añadir Método de Pago"
              onPress={() => setShowAddForm(true)}
              variant="outline"
              style={styles.addButton}
            />
          </Animated.View>
        )}

        {/* Formulario para nuevo método */}
        {showAddForm && (
          <Animated.View entering={FadeInDown.delay(200)}>
            <Card style={styles.formCard}>
              <Text style={styles.formTitle}>Nuevo Método de Pago</Text>
              
              <Input
                label="Nombre del Método"
                placeholder="Visa Principal, Mastercard, etc."
                value={newPayment.title}
                onChangeText={(value) => setNewPayment(prev => ({ ...prev, title: value }))}
                leftIcon={<Text style={styles.inputIcon}>🏷️</Text>}
              />

              <Input
                label="Número de Tarjeta"
                placeholder="1234 5678 9012 3456"
                value={newPayment.cardNumber}
                onChangeText={(value) => setNewPayment(prev => ({ ...prev, cardNumber: value.replace(/\s/g, '') }))}
                keyboardType="numeric"
                maxLength={16}
                leftIcon={<Text style={styles.inputIcon}>💳</Text>}
              />

              <View style={styles.row}>
                <Input
                  label="Fecha de Vencimiento"
                  placeholder="MM/AA"
                  value={newPayment.expiryDate}
                  onChangeText={(value) => setNewPayment(prev => ({ ...prev, expiryDate: value }))}
                  containerStyle={styles.halfInput}
                  maxLength={5}
                  leftIcon={<Text style={styles.inputIcon}>📅</Text>}
                />
                
                <Input
                  label="CVV"
                  placeholder="123"
                  value={newPayment.cvv}
                  onChangeText={(value) => setNewPayment(prev => ({ ...prev, cvv: value }))}
                  containerStyle={styles.halfInput}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                  leftIcon={<Text style={styles.inputIcon}>🔒</Text>}
                />
              </View>

              <Input
                label="Nombre en la Tarjeta"
                placeholder="Como aparece en la tarjeta"
                value={newPayment.cardName}
                onChangeText={(value) => setNewPayment(prev => ({ ...prev, cardName: value }))}
                leftIcon={<Text style={styles.inputIcon}>👤</Text>}
              />

              <View style={styles.formActions}>
                <Button
                  title="Cancelar"
                  onPress={() => {
                    setShowAddForm(false);
                    setNewPayment({
                      type: 'card',
                      title: '',
                      cardNumber: '',
                      expiryDate: '',
                      cvv: '',
                      cardName: '',
                    });
                  }}
                  variant="ghost"
                  style={styles.cancelButton}
                />
                <Button
                  title="Guardar"
                  onPress={handleAddPayment}
                  loading={loading}
                  style={styles.saveButton}
                />
              </View>
            </Card>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 50,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  headerContent: {
    gap: Spacing.sm,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 0,
  },
  backButtonText: {
    color: 'white',
    fontSize: FontSizes.md,
  },
  headerTitle: {
    fontSize: FontSizes.xxxl,
    fontWeight: '800',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  
  // Métodos de pago existentes
  paymentCard: {
    marginBottom: Spacing.md,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  paymentIcon: {
    fontSize: 32,
  },
  paymentTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  paymentDetails: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  defaultBadge: {
    backgroundColor: Colors.success,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  defaultText: {
    color: 'white',
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  paymentActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  deleteButton: {
    borderColor: Colors.error,
  },
  deleteButtonText: {
    color: Colors.error,
  },
  
  // Botón agregar
  addButton: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  
  // Formulario
  formCard: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  formTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  inputIcon: {
    fontSize: FontSizes.lg,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
  formActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 1,
  },
});