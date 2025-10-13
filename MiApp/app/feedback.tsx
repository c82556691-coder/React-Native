import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useFeedback } from '../contexts/FeedbackContext';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function FeedbackScreen() {
  const router = useRouter();
  const { sendFeedback } = useFeedback();
  const [loading, setLoading] = useState(false);
  
  const [selectedType, setSelectedType] = useState<'queja' | 'sugerencia' | 'comentario'>('comentario');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const feedbackTypes = [
    {
      key: 'comentario' as const,
      title: 'Comentario',
      subtitle: 'Comparte tu opinión general',
      icon: '💬',
      color: Colors.primary
    },
    {
      key: 'sugerencia' as const,
      title: 'Sugerencia',
      subtitle: 'Ayúdanos a mejorar',
      icon: '💡',
      color: Colors.warning
    },
    {
      key: 'queja' as const,
      title: 'Queja',
      subtitle: 'Reporta un problema',
      icon: '⚠️',
      color: Colors.error
    }
  ];

  const handleSubmit = async () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu correo electrónico');
      return;
    }

    if (!message.trim()) {
      Alert.alert('Error', 'Por favor escribe tu mensaje');
      return;
    }

    if (message.length < 10) {
      Alert.alert('Error', 'El mensaje debe tener al menos 10 caracteres');
      return;
    }

    setLoading(true);

    try {
      const success = await sendFeedback(selectedType, email, message);
      
      if (success) {
        Alert.alert(
          '✅ Mensaje Enviado',
          `Tu ${selectedType} ha sido enviado exitosamente. Te responderemos a ${email} lo antes posible.\n\n¡Gracias por tu feedback!`,
          [
            {
              text: 'OK',
              onPress: () => {
                setEmail('');
                setMessage('');
                router.back();
              }
            }
          ]
        );
      } else {
        Alert.alert(
          'Error al Enviar',
          'Hubo un problema enviando tu mensaje. Por favor intenta nuevamente.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const renderFeedbackType = (type: typeof feedbackTypes[0]) => (
    <TouchableOpacity
      key={type.key}
      style={[
        styles.typeCard,
        selectedType === type.key && styles.typeCardSelected,
        { borderColor: selectedType === type.key ? type.color : Colors.border }
      ]}
      onPress={() => setSelectedType(type.key)}
    >
      <View style={[styles.typeIcon, { backgroundColor: type.color }]}>
        <Text style={styles.typeIconText}>{type.icon}</Text>
      </View>
      <Text style={[
        styles.typeTitle,
        selectedType === type.key && { color: type.color }
      ]}>
        {type.title}
      </Text>
      <Text style={styles.typeSubtitle}>{type.subtitle}</Text>
      {selectedType === type.key && (
        <Text style={[styles.checkmark, { color: type.color }]}>✓</Text>
      )}
    </TouchableOpacity>
  );

  const getSelectedTypeData = () => {
    return feedbackTypes.find(type => type.key === selectedType)!;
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
          <Text style={styles.headerTitle}>💬 Feedback</Text>
          <Text style={styles.headerSubtitle}>
            Tu opinión es muy importante para nosotros
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Mensaje de bienvenida */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Card style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>¡Tu voz importa! 🗣️</Text>
            <Text style={styles.welcomeText}>
              Nos encanta escuchar a nuestros usuarios. Ya sea un comentario, 
              una sugerencia para mejorar o reportar algún problema, 
              estamos aquí para escucharte.
            </Text>
          </Card>
        </Animated.View>

        {/* Tipo de feedback */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Tipo de Mensaje</Text>
            <View style={styles.typesGrid}>
              {feedbackTypes.map(renderFeedbackType)}
            </View>
          </Card>
        </Animated.View>

        {/* Formulario */}
        <Animated.View entering={FadeInDown.delay(400)}>
          <Card style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={[styles.formTitle, { color: getSelectedTypeData().color }]}>
                {getSelectedTypeData().icon} {getSelectedTypeData().title}
              </Text>
              <Text style={styles.formSubtitle}>
                {getSelectedTypeData().subtitle}
              </Text>
            </View>

            <Input
              label="Tu Correo Electrónico"
              placeholder="ejemplo@correo.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Text style={styles.inputIcon}>📧</Text>}
            />

            <View style={styles.messageContainer}>
              <Text style={styles.messageLabel}>Tu Mensaje</Text>
              <TextInput
                style={styles.messageInput}
                placeholder={`Escribe tu ${selectedType} aquí...`}
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                maxLength={500}
              />
              <Text style={styles.characterCount}>
                {message.length}/500 caracteres
              </Text>
            </View>

            <Button
              title={loading ? 'Enviando...' : `Enviar ${getSelectedTypeData().title}`}
              onPress={handleSubmit}
              loading={loading}
              style={[styles.submitButton, { backgroundColor: getSelectedTypeData().color }]}
            />
          </Card>
        </Animated.View>

        {/* Información adicional */}
        <Animated.View entering={FadeInDown.delay(600)}>
          <Card style={styles.infoCard}>
            <Text style={styles.infoTitle}>📋 Información Importante</Text>
            <View style={styles.infoList}>
              <Text style={styles.infoItem}>
                • Todos los mensajes son enviados a: carlosaguilardark22@gmail.com
              </Text>
              <Text style={styles.infoItem}>
                • Responderemos a tu correo en menos de 24 horas
              </Text>
              <Text style={styles.infoItem}>
                • Tu feedback nos ayuda a mejorar continuamente
              </Text>
              <Text style={styles.infoItem}>
                • Todos los mensajes son tratados con confidencialidad
              </Text>
            </View>
          </Card>
        </Animated.View>

        {/* Contacto alternativo */}
        <Animated.View entering={FadeInDown.delay(800)}>
          <Card style={styles.contactCard}>
            <Text style={styles.contactTitle}>¿Prefieres otro método?</Text>
            <Text style={styles.contactText}>
              También puedes contactarnos directamente por WhatsApp o teléfono
            </Text>
            <Button
              title="Ver Opciones de Contacto"
              onPress={() => router.push('/contact')}
              variant="outline"
              style={styles.contactButton}
            />
          </Card>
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
  
  // Bienvenida
  welcomeCard: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  welcomeText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  
  // Secciones
  sectionCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  
  // Tipos de feedback
  typesGrid: {
    gap: Spacing.md,
  },
  typeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
  },
  typeCardSelected: {
    backgroundColor: Colors.surface,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  typeIconText: {
    fontSize: 20,
  },
  typeTitle: {
    flex: 1,
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  typeSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginRight: Spacing.md,
  },
  checkmark: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
  },
  
  // Formulario
  formCard: {
    marginBottom: Spacing.lg,
  },
  formHeader: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  formTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  formSubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  inputIcon: {
    fontSize: FontSizes.lg,
  },
  
  // Mensaje
  messageContainer: {
    marginBottom: Spacing.lg,
  },
  messageLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  messageInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
    backgroundColor: Colors.surfaceSecondary,
    minHeight: 120,
  },
  characterCount: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    textAlign: 'right',
    marginTop: Spacing.xs,
  },
  
  submitButton: {
    marginTop: Spacing.md,
  },
  
  // Información
  infoCard: {
    marginBottom: Spacing.lg,
  },
  infoTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoList: {
    gap: Spacing.sm,
  },
  infoItem: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  
  // Contacto alternativo
  contactCard: {
    marginBottom: Spacing.xxl,
    alignItems: 'center',
  },
  contactTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  contactText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  contactButton: {
    width: '100%',
  },
});