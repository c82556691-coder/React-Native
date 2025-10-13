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

interface Address {
  id: string;
  title: string;
  fullAddress: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export default function AddressesScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      title: 'Casa',
      fullAddress: 'Av. Principal 123, Col. Centro',
      city: 'Ciudad de México',
      postalCode: '12345',
      isDefault: true,
    },
    {
      id: '2',
      title: 'Trabajo',
      fullAddress: 'Calle Secundaria 456, Col. Empresarial',
      city: 'Ciudad de México',
      postalCode: '54321',
      isDefault: false,
    },
  ]);

  const [newAddress, setNewAddress] = useState({
    title: '',
    fullAddress: '',
    city: '',
    postalCode: '',
  });

  const handleAddAddress = async () => {
    if (!newAddress.title || !newAddress.fullAddress || !newAddress.city || !newAddress.postalCode) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const address: Address = {
        id: Date.now().toString(),
        ...newAddress,
        isDefault: addresses.length === 0,
      };
      
      setAddresses(prev => [...prev, address]);
      setNewAddress({ title: '', fullAddress: '', city: '', postalCode: '' });
      setShowAddForm(false);
      
      Alert.alert('✅ Dirección Agregada', 'La dirección ha sido guardada correctamente.');
    } catch (error) {
      Alert.alert('Error', 'No se pudo agregar la dirección');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = (id: string) => {
    Alert.alert(
      'Eliminar Dirección',
      '¿Estás seguro de que quieres eliminar esta dirección?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setAddresses(prev => prev.filter(addr => addr.id !== id));
          }
        }
      ]
    );
  };

  const handleSetDefault = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const renderAddress = (address: Address) => (
    <Card key={address.id} style={styles.addressCard}>
      <View style={styles.addressHeader}>
        <Text style={styles.addressTitle}>{address.title}</Text>
        {address.isDefault && (
          <View style={styles.defaultBadge}>
            <Text style={styles.defaultText}>Por defecto</Text>
          </View>
        )}
      </View>
      
      <Text style={styles.addressText}>{address.fullAddress}</Text>
      <Text style={styles.addressText}>{address.city}, CP: {address.postalCode}</Text>
      
      <View style={styles.addressActions}>
        {!address.isDefault && (
          <Button
            title="Hacer por defecto"
            onPress={() => handleSetDefault(address.id)}
            variant="outline"
            size="small"
            style={styles.actionButton}
          />
        )}
        <Button
          title="Eliminar"
          onPress={() => handleDeleteAddress(address.id)}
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
          <Text style={styles.headerTitle}>📍 Mis Direcciones</Text>
          <Text style={styles.headerSubtitle}>
            Administra tus direcciones de envío
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Lista de direcciones */}
        <Animated.View entering={FadeInDown.delay(200)}>
          {addresses.map(renderAddress)}
        </Animated.View>

        {/* Botón para agregar nueva dirección */}
        {!showAddForm && (
          <Animated.View entering={FadeInDown.delay(400)}>
            <Button
              title="+ Añadir Nueva Dirección"
              onPress={() => setShowAddForm(true)}
              variant="outline"
              style={styles.addButton}
            />
          </Animated.View>
        )}

        {/* Formulario para nueva dirección */}
        {showAddForm && (
          <Animated.View entering={FadeInDown.delay(200)}>
            <Card style={styles.formCard}>
              <Text style={styles.formTitle}>Nueva Dirección</Text>
              
              <Input
                label="Nombre de la Dirección"
                placeholder="Casa, Trabajo, etc."
                value={newAddress.title}
                onChangeText={(value) => setNewAddress(prev => ({ ...prev, title: value }))}
                leftIcon={<Text style={styles.inputIcon}>🏷️</Text>}
              />

              <Input
                label="Dirección Completa"
                placeholder="Calle, número, colonia"
                value={newAddress.fullAddress}
                onChangeText={(value) => setNewAddress(prev => ({ ...prev, fullAddress: value }))}
                leftIcon={<Text style={styles.inputIcon}>📍</Text>}
              />

              <Input
                label="Ciudad"
                placeholder="Tu ciudad"
                value={newAddress.city}
                onChangeText={(value) => setNewAddress(prev => ({ ...prev, city: value }))}
                leftIcon={<Text style={styles.inputIcon}>🏙️</Text>}
              />

              <Input
                label="Código Postal"
                placeholder="12345"
                value={newAddress.postalCode}
                onChangeText={(value) => setNewAddress(prev => ({ ...prev, postalCode: value }))}
                keyboardType="numeric"
                leftIcon={<Text style={styles.inputIcon}>📮</Text>}
              />

              <View style={styles.formActions}>
                <Button
                  title="Cancelar"
                  onPress={() => {
                    setShowAddForm(false);
                    setNewAddress({ title: '', fullAddress: '', city: '', postalCode: '' });
                  }}
                  variant="ghost"
                  style={styles.cancelButton}
                />
                <Button
                  title="Guardar"
                  onPress={handleAddAddress}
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
  
  // Direcciones existentes
  addressCard: {
    marginBottom: Spacing.md,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  addressTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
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
  addressText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  addressActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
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