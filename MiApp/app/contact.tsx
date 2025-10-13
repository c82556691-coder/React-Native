import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function ContactScreen() {
  const router = useRouter();

  const contactMethods = [
    {
      id: 'email',
      title: 'Correo Electrónico',
      subtitle: 'Envíanos un mensaje',
      value: 'carlosaguilardark22@gmail.com',
      icon: '📧',
      action: () => {
        Linking.openURL('mailto:carlosaguilardark22@gmail.com?subject=Consulta desde Tienda Virtual')
          .catch(() => Alert.alert('Error', 'No se pudo abrir el cliente de correo'));
      }
    },
    {
      id: 'phone',
      title: 'Teléfono',
      subtitle: 'Llámanos directamente',
      value: '+53 5393 2292',
      icon: '📞',
      action: () => {
        Linking.openURL('tel:+5353932292')
          .catch(() => Alert.alert('Error', 'No se pudo realizar la llamada'));
      }
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp',
      subtitle: 'Chatea con nosotros',
      value: '+53 5393 2292',
      icon: '💬',
      action: () => {
        const message = encodeURIComponent('Hola, me contacto desde la Tienda Virtual');
        Linking.openURL(`whatsapp://send?phone=5353932292&text=${message}`)
          .catch(() => {
            // Si no tiene WhatsApp instalado, abrir en el navegador
            Linking.openURL(`https://wa.me/5353932292?text=${message}`)
              .catch(() => Alert.alert('Error', 'No se pudo abrir WhatsApp'));
          });
      }
    }
  ];

  const quickActions = [
    {
      title: 'Horarios de Atención',
      subtitle: 'Lunes a Viernes: 9:00 AM - 6:00 PM\nSábados: 9:00 AM - 2:00 PM',
      icon: '🕒',
      color: Colors.primary
    },
    {
      title: 'Ubicación',
      subtitle: 'Servicio disponible en toda Cuba',
      icon: '📍',
      color: Colors.success
    },
    {
      title: 'Respuesta Rápida',
      subtitle: 'Respondemos en menos de 2 horas',
      icon: '⚡',
      color: Colors.warning
    }
  ];

  const renderContactMethod = (method: typeof contactMethods[0], index: number) => (
    <Animated.View key={method.id} entering={FadeInDown.delay(200 + index * 100)}>
      <TouchableOpacity onPress={method.action}>
        <Card style={styles.contactCard}>
          <View style={styles.contactHeader}>
            <Text style={styles.contactIcon}>{method.icon}</Text>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>{method.title}</Text>
              <Text style={styles.contactSubtitle}>{method.subtitle}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
          <Text style={styles.contactValue}>{method.value}</Text>
        </Card>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderQuickAction = (action: typeof quickActions[0], index: number) => (
    <Animated.View key={index} entering={FadeInDown.delay(600 + index * 100)}>
      <Card style={styles.actionCard}>
        <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
          <Text style={styles.actionIconText}>{action.icon}</Text>
        </View>
        <Text style={styles.actionTitle}>{action.title}</Text>
        <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
      </Card>
    </Animated.View>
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
          <Text style={styles.headerTitle}>📞 Contacto</Text>
          <Text style={styles.headerSubtitle}>
            Estamos aquí para ayudarte
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Mensaje de bienvenida */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Card style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>¡Hola! 👋</Text>
            <Text style={styles.welcomeText}>
              ¿Tienes alguna pregunta o necesitas ayuda? Estamos aquí para asistirte. 
              Puedes contactarnos a través de cualquiera de los siguientes medios:
            </Text>
          </Card>
        </Animated.View>

        {/* Métodos de contacto */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Métodos de Contacto</Text>
          {contactMethods.map(renderContactMethod)}
        </View>

        {/* Información adicional */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información Adicional</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map(renderQuickAction)}
          </View>
        </View>

        {/* Mensaje final */}
        <Animated.View entering={FadeInDown.delay(1000)}>
          <Card style={styles.finalCard}>
            <Text style={styles.finalTitle}>💝 ¡Gracias por elegirnos!</Text>
            <Text style={styles.finalText}>
              Tu satisfacción es nuestra prioridad. No dudes en contactarnos 
              para cualquier consulta, sugerencia o problema que puedas tener.
            </Text>
            
            <Button
              title="Enviar Mensaje Rápido"
              onPress={() => router.push('/feedback')}
              style={styles.feedbackButton}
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
    marginBottom: Spacing.xl,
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
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  
  // Métodos de contacto
  contactCard: {
    marginBottom: Spacing.md,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  contactIcon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  contactSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  arrow: {
    fontSize: 20,
    color: Colors.textSecondary,
  },
  contactValue: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.primary,
    marginLeft: 40,
  },
  
  // Acciones rápidas
  actionsGrid: {
    gap: Spacing.md,
  },
  actionCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  actionIconText: {
    fontSize: 24,
  },
  actionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  
  // Mensaje final
  finalCard: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  finalTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  finalText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  feedbackButton: {
    width: '100%',
  },
});