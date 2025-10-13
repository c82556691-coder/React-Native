import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function SupportScreen() {
  const router = useRouter();
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: '¿Cómo puedo realizar un pedido?',
      answer: 'Para realizar un pedido, simplemente navega por nuestros productos, agrega los que desees al carrito y procede al pago. El proceso es muy sencillo y seguro.',
      category: 'Pedidos'
    },
    {
      id: '2',
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos tarjetas de crédito y débito (Visa, Mastercard), transferencias bancarias y otros métodos de pago digitales.',
      category: 'Pagos'
    },
    {
      id: '3',
      question: '¿Cuánto tiempo tarda la entrega?',
      answer: 'El tiempo de entrega varía según tu ubicación. Generalmente, las entregas se realizan entre 2-5 días hábiles en áreas urbanas.',
      category: 'Envíos'
    },
    {
      id: '4',
      question: '¿Puedo cancelar mi pedido?',
      answer: 'Sí, puedes cancelar tu pedido antes de que sea procesado para envío. Contacta con nuestro equipo de soporte lo antes posible.',
      category: 'Pedidos'
    },
    {
      id: '5',
      question: '¿Cómo puedo rastrear mi pedido?',
      answer: 'Una vez que tu pedido sea enviado, recibirás un código de seguimiento por email para rastrear tu paquete.',
      category: 'Envíos'
    },
    {
      id: '6',
      question: '¿Qué hago si mi producto llega dañado?',
      answer: 'Si tu producto llega dañado, contacta inmediatamente con nuestro servicio al cliente. Te ayudaremos con el reemplazo o reembolso.',
      category: 'Devoluciones'
    },
    {
      id: '7',
      question: '¿Tienen política de devoluciones?',
      answer: 'Sí, ofrecemos devoluciones dentro de los primeros 30 días después de la compra, siempre que el producto esté en condiciones originales.',
      category: 'Devoluciones'
    },
    {
      id: '8',
      question: '¿Cómo puedo cambiar mi información personal?',
      answer: 'Puedes actualizar tu información personal desde la sección "Información Personal" en tu perfil de usuario.',
      category: 'Cuenta'
    }
  ];

  const categories = ['Todos', ...Array.from(new Set(faqData.map(item => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredFAQ = selectedCategory === 'Todos' 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory);

  const supportOptions = [
    {
      title: 'Chat en Vivo',
      subtitle: 'Habla con un agente ahora',
      icon: '💬',
      action: () => Alert.alert('Chat en Vivo', 'Función próximamente disponible')
    },
    {
      title: 'Llamar Soporte',
      subtitle: '+53 5393 2292',
      icon: '📞',
      action: () => router.push('/contact')
    },
    {
      title: 'Enviar Email',
      subtitle: 'carlosaguilardark22@gmail.com',
      icon: '📧',
      action: () => router.push('/contact')
    },
    {
      title: 'Reportar Problema',
      subtitle: 'Describe tu problema',
      icon: '🐛',
      action: () => router.push('/feedback')
    }
  ];

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const renderCategory = (category: string, index: number) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.categoryButtonActive
      ]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text style={[
        styles.categoryText,
        selectedCategory === category && styles.categoryTextActive
      ]}>
        {category}
      </Text>
    </TouchableOpacity>
  );

  const renderFAQItem = (item: FAQItem, index: number) => (
    <Animated.View key={item.id} entering={FadeInDown.delay(200 + index * 50)}>
      <Card style={styles.faqCard}>
        <TouchableOpacity onPress={() => toggleFAQ(item.id)}>
          <View style={styles.faqHeader}>
            <Text style={styles.faqQuestion}>{item.question}</Text>
            <Text style={[
              styles.faqToggle,
              expandedFAQ === item.id && styles.faqToggleExpanded
            ]}>
              {expandedFAQ === item.id ? '−' : '+'}
            </Text>
          </View>
        </TouchableOpacity>
        
        {expandedFAQ === item.id && (
          <Animated.View entering={FadeInDown.duration(300)}>
            <View style={styles.faqAnswer}>
              <Text style={styles.faqAnswerText}>{item.answer}</Text>
            </View>
          </Animated.View>
        )}
      </Card>
    </Animated.View>
  );

  const renderSupportOption = (option: typeof supportOptions[0], index: number) => (
    <Animated.View key={index} entering={FadeInDown.delay(100 + index * 100)}>
      <TouchableOpacity onPress={option.action}>
        <Card style={styles.supportCard}>
          <Text style={styles.supportIcon}>{option.icon}</Text>
          <View style={styles.supportInfo}>
            <Text style={styles.supportTitle}>{option.title}</Text>
            <Text style={styles.supportSubtitle}>{option.subtitle}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Card>
      </TouchableOpacity>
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
          <Text style={styles.headerTitle}>❓ Ayuda y Soporte</Text>
          <Text style={styles.headerSubtitle}>
            Encuentra respuestas a tus preguntas
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Opciones de soporte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>¿Necesitas ayuda inmediata?</Text>
          <View style={styles.supportGrid}>
            {supportOptions.map(renderSupportOption)}
          </View>
        </View>

        {/* Preguntas frecuentes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preguntas Frecuentes</Text>
          
          {/* Filtros de categoría */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
          >
            {categories.map(renderCategory)}
          </ScrollView>

          {/* Lista de FAQ */}
          <View style={styles.faqList}>
            {filteredFAQ.map(renderFAQItem)}
          </View>
        </View>

        {/* Información adicional */}
        <Animated.View entering={FadeInDown.delay(800)}>
          <Card style={styles.infoCard}>
            <Text style={styles.infoTitle}>🕒 Horarios de Atención</Text>
            <Text style={styles.infoText}>
              Lunes a Viernes: 9:00 AM - 6:00 PM{'\n'}
              Sábados: 9:00 AM - 2:00 PM{'\n'}
              Domingos: Cerrado
            </Text>
            
            <Text style={styles.infoTitle}>⚡ Tiempo de Respuesta</Text>
            <Text style={styles.infoText}>
              • Chat en vivo: Inmediato{'\n'}
              • Email: Menos de 2 horas{'\n'}
              • Teléfono: Inmediato
            </Text>
          </Card>
        </Animated.View>

        {/* Botón de contacto */}
        <Animated.View entering={FadeInDown.delay(1000)}>
          <Button
            title="¿No encontraste lo que buscas? Contáctanos"
            onPress={() => router.push('/contact')}
            style={styles.contactButton}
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
  
  // Opciones de soporte
  supportGrid: {
    gap: Spacing.sm,
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  supportIcon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  supportSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  arrow: {
    fontSize: 20,
    color: Colors.textSecondary,
  },
  
  // Categorías FAQ
  categoriesContainer: {
    marginBottom: Spacing.lg,
  },
  categoryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  categoryTextActive: {
    color: 'white',
  },
  
  // FAQ
  faqList: {
    gap: Spacing.sm,
  },
  faqCard: {
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    flex: 1,
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 22,
  },
  faqToggle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.primary,
    marginLeft: Spacing.md,
    minWidth: 20,
    textAlign: 'center',
  },
  faqToggleExpanded: {
    transform: [{ rotate: '0deg' }],
  },
  faqAnswer: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  faqAnswerText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  
  // Información adicional
  infoCard: {
    marginBottom: Spacing.lg,
  },
  infoTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  
  // Botón contacto
  contactButton: {
    marginBottom: Spacing.xxl,
  },
});