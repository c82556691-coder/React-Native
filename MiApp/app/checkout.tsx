import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useCart } from '../contexts/CartContext';
import { Colors, Spacing, FontSizes } from '../constants/theme';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function CheckoutScreen() {
  const { items, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const processPayment = async () => {
    setLoading(true);

    try {
      // Simular procesamiento de pago (2 segundos)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Limpiar carrito
      clearCart();
      
      // Mostrar mensaje de éxito
      Alert.alert(
        '🎉 ¡Compra Finalizada!',
        `Tu pedido ha sido procesado exitosamente.\n\nTotal pagado: $${getTotalPrice().toFixed(2)}\n\n¿Deseas seguir comprando?`,
        [
          {
            text: 'Seguir Comprando',
            onPress: () => router.push('/(tabs)')
          },
          {
            text: 'Ver Mis Pedidos',
            onPress: () => router.push('/(tabs)/orders')
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error procesando el pago');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={styles.background}
      >
        <View style={styles.content}>
          {/* Header */}
          <Animated.View entering={FadeInUp} style={styles.header}>
            <Text style={styles.headerTitle}>💳 Finalizar Compra</Text>
            <Text style={styles.headerSubtitle}>
              Confirma tu pedido y procede al pago
            </Text>
          </Animated.View>

          {/* Resumen del pedido */}
          <Animated.View entering={FadeInDown.delay(200)}>
            <Card style={styles.orderCard}>
              <Text style={styles.sectionTitle}>📦 Resumen del Pedido</Text>
              
              {items.map(item => (
                <View key={item.id} style={styles.orderItem}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDetails}>
                    {item.quantity} x ${item.price} = ${(item.quantity * item.price).toFixed(2)}
                  </Text>
                </View>
              ))}
              
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total a Pagar:</Text>
                <Text style={styles.totalAmount}>${getTotalPrice().toFixed(2)}</Text>
              </View>
            </Card>
          </Animated.View>

          {/* Información de pago */}
          <Animated.View entering={FadeInDown.delay(400)}>
            <Card style={styles.paymentCard}>
              <Text style={styles.paymentTitle}>🔒 Pago Seguro</Text>
              <Text style={styles.paymentDescription}>
                Tu pago será procesado de forma segura. Al confirmar, aceptas nuestros términos y condiciones.
              </Text>
              
              <Button
                title={loading ? 'Procesando Pago...' : `Pagar $${getTotalPrice().toFixed(2)}`}
                onPress={processPayment}
                loading={loading}
                disabled={loading}
                style={styles.payButton}
                icon={loading ? <ActivityIndicator color="white" size="small" /> : <Text style={styles.payIcon}>💳</Text>}
              />
            </Card>
          </Animated.View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
  },
  
  // Header
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  headerTitle: {
    fontSize: FontSizes.xxxl,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  headerSubtitle: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  
  // Resumen del pedido
  orderCard: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemName: {
    flex: 1,
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  itemDetails: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 2,
    borderTopColor: Colors.primary,
  },
  totalLabel: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  totalAmount: {
    fontSize: FontSizes.xl,
    fontWeight: '800',
    color: Colors.primary,
  },
  
  // Información de pago
  paymentCard: {
    alignItems: 'center',
  },
  paymentTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  paymentDescription: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xl,
  },
  payButton: {
    width: '100%',
    marginTop: Spacing.md,
  },
  payIcon: {
    fontSize: FontSizes.lg,
    marginRight: Spacing.sm,
  },
});