import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../contexts/AuthContext';
import { Colors, Spacing, BorderRadius, FontSizes, Shadows } from '../constants/theme';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, register } = useAuth();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (!isLogin && !name) {
      Alert.alert('Error', 'Por favor ingresa tu nombre');
      return;
    }

    setLoading(true);

    try {
      let success = false;
      
      if (isLogin) {
        success = await login(email, password);
      } else {
        success = await register(email, password, name);
      }

      if (success) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Credenciales inválidas');
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      
      {/* Fondo con gradiente */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={styles.background}
      >
        <KeyboardAvoidingView 
          style={styles.keyboardContainer} 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Header animado */}
            <Animated.View entering={FadeInUp} style={styles.header}>
              <Text style={styles.logo}>🛍️</Text>
              <Text style={styles.appName}>Tienda Virtual</Text>
              <Text style={styles.tagline}>Tu tienda favorita</Text>
            </Animated.View>

            {/* Formulario */}
            <Animated.View entering={FadeInDown.delay(200)}>
              <Card style={styles.formCard} shadow="large">
                <Text style={styles.title}>
                  {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
                </Text>
                
                <Text style={styles.subtitle}>
                  {isLogin ? 'Bienvenido de vuelta' : 'Crea tu cuenta nueva'}
                </Text>

                {!isLogin && (
                  <Input
                    label="Nombre completo"
                    placeholder="Ingresa tu nombre"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                    leftIcon={<Text style={styles.inputIcon}>👤</Text>}
                  />
                )}

                <Input
                  label="Correo electrónico"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={<Text style={styles.inputIcon}>📧</Text>}
                />

                <Input
                  label="Contraseña"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  leftIcon={<Text style={styles.inputIcon}>🔒</Text>}
                />

                <Button
                  title={loading ? 'Cargando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
                  onPress={handleSubmit}
                  loading={loading}
                  disabled={loading}
                  style={styles.submitButton}
                />

                <Button
                  title={isLogin 
                    ? '¿No tienes cuenta? Regístrate' 
                    : '¿Ya tienes cuenta? Inicia sesión'
                  }
                  onPress={() => setIsLogin(!isLogin)}
                  variant="ghost"
                  style={styles.switchButton}
                />
              </Card>
            </Animated.View>

            {/* Footer */}
            <Animated.View entering={FadeInUp.delay(400)} style={styles.footer}>
              <Text style={styles.footerText}>
                Al continuar, aceptas nuestros términos y condiciones
              </Text>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  
  // Header
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  logo: {
    fontSize: 60,
    marginBottom: Spacing.sm,
  },
  appName: {
    fontSize: FontSizes.xxxl,
    fontWeight: '800',
    color: 'white',
    marginBottom: Spacing.xs,
  },
  tagline: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  
  // Formulario
  formCard: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.sm,
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSizes.md,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    color: Colors.textSecondary,
  },
  inputIcon: {
    fontSize: FontSizes.lg,
  },
  submitButton: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  switchButton: {
    marginTop: Spacing.sm,
  },
  
  // Footer
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: FontSizes.xs,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 18,
  },
});