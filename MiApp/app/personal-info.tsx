import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../contexts/AuthContext';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function PersonalInfoScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [personalData, setPersonalData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    birthDate: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'México',
  });

  const handleInputChange = (field: string, value: string) => {
    setPersonalData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    
    try {
      // Simular guardado
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert(
        '✅ Información Guardada',
        'Tu información personal ha sido actualizada correctamente.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar la información');
    } finally {
      setLoading(false);
    }
  };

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
          <Text style={styles.headerTitle}>👤 Información Personal</Text>
          <Text style={styles.headerSubtitle}>
            Administra tu información personal
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(200)}>
          <Card style={styles.formCard}>
            <Text style={styles.sectionTitle}>Datos Personales</Text>
            
            <Input
              label="Nombre Completo"
              placeholder="Ingresa tu nombre completo"
              value={personalData.name}
              onChangeText={(value) => handleInputChange('name', value)}
              leftIcon={<Text style={styles.inputIcon}>👤</Text>}
            />

            <Input
              label="Correo Electrónico"
              placeholder="ejemplo@correo.com"
              value={personalData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              leftIcon={<Text style={styles.inputIcon}>📧</Text>}
            />

            <Input
              label="Teléfono"
              placeholder="+52 123 456 7890"
              value={personalData.phone}
              onChangeText={(value) => handleInputChange('phone', value)}
              keyboardType="phone-pad"
              leftIcon={<Text style={styles.inputIcon}>📱</Text>}
            />

            <Input
              label="Fecha de Nacimiento"
              placeholder="DD/MM/AAAA"
              value={personalData.birthDate}
              onChangeText={(value) => handleInputChange('birthDate', value)}
              leftIcon={<Text style={styles.inputIcon}>🎂</Text>}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400)}>
          <Card style={styles.formCard}>
            <Text style={styles.sectionTitle}>Dirección</Text>
            
            <Input
              label="Dirección Completa"
              placeholder="Calle, número, colonia"
              value={personalData.address}
              onChangeText={(value) => handleInputChange('address', value)}
              leftIcon={<Text style={styles.inputIcon}>📍</Text>}
            />

            <Input
              label="Ciudad"
              placeholder="Tu ciudad"
              value={personalData.city}
              onChangeText={(value) => handleInputChange('city', value)}
              leftIcon={<Text style={styles.inputIcon}>🏙️</Text>}
            />

            <Input
              label="Código Postal"
              placeholder="12345"
              value={personalData.postalCode}
              onChangeText={(value) => handleInputChange('postalCode', value)}
              keyboardType="numeric"
              leftIcon={<Text style={styles.inputIcon}>📮</Text>}
            />

            <Input
              label="País"
              placeholder="País"
              value={personalData.country}
              onChangeText={(value) => handleInputChange('country', value)}
              leftIcon={<Text style={styles.inputIcon}>🌎</Text>}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(600)}>
          <Button
            title="Guardar Información"
            onPress={handleSave}
            loading={loading}
            style={styles.saveButton}
          />
        </Animated.View>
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
  formCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  inputIcon: {
    fontSize: FontSizes.lg,
  },
  saveButton: {
    marginTop: Spacing.md,
    marginBottom: Spacing.xxl,
  },
});