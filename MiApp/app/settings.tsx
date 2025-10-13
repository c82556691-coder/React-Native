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
import { useSettings, AppTheme, AppLanguage, FontSize } from '../contexts/SettingsContext';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, language, fontSize, setTheme, setLanguage, setFontSize, getThemeColors, getText } = useSettings();
  const [loading, setLoading] = useState(false);

  const themeColors = getThemeColors();

  const themes: { key: AppTheme; name: string; colors: any }[] = [
    { key: 'blue', name: 'Azul', colors: { primary: '#007AFF', secondary: '#5AC8FA' } },
    { key: 'green', name: 'Verde', colors: { primary: '#34C759', secondary: '#30D158' } },
    { key: 'purple', name: 'Morado', colors: { primary: '#AF52DE', secondary: '#BF5AF2' } },
    { key: 'orange', name: 'Naranja', colors: { primary: '#FF9500', secondary: '#FF9F0A' } },
  ];

  const languages: { key: AppLanguage; name: string; flag: string }[] = [
    { key: 'es', name: 'Español', flag: '🇪🇸' },
    { key: 'en', name: 'English', flag: '🇺🇸' },
  ];

  const fontSizes: { key: FontSize; name: string; example: string }[] = [
    { key: 'small', name: 'Pequeño', example: 'Aa' },
    { key: 'medium', name: 'Mediano', example: 'Aa' },
    { key: 'large', name: 'Grande', example: 'Aa' },
  ];

  const handleSaveSettings = async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      Alert.alert(
        '✅ Configuración Guardada',
        'Tus preferencias han sido guardadas correctamente.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar la configuración');
    } finally {
      setLoading(false);
    }
  };

  const renderThemeOption = (themeOption: typeof themes[0]) => (
    <TouchableOpacity
      key={themeOption.key}
      style={[
        styles.optionCard,
        theme === themeOption.key && styles.selectedOption
      ]}
      onPress={() => setTheme(themeOption.key)}
    >
      <View style={styles.themePreview}>
        <View style={[styles.themeColor, { backgroundColor: themeOption.colors.primary }]} />
        <View style={[styles.themeColor, { backgroundColor: themeOption.colors.secondary }]} />
      </View>
      <Text style={[
        styles.optionText,
        theme === themeOption.key && styles.selectedText
      ]}>
        {themeOption.name}
      </Text>
      {theme === themeOption.key && (
        <Text style={styles.checkmark}>✓</Text>
      )}
    </TouchableOpacity>
  );

  const renderLanguageOption = (languageOption: typeof languages[0]) => (
    <TouchableOpacity
      key={languageOption.key}
      style={[
        styles.optionCard,
        language === languageOption.key && styles.selectedOption
      ]}
      onPress={() => setLanguage(languageOption.key)}
    >
      <Text style={styles.flagIcon}>{languageOption.flag}</Text>
      <Text style={[
        styles.optionText,
        language === languageOption.key && styles.selectedText
      ]}>
        {languageOption.name}
      </Text>
      {language === languageOption.key && (
        <Text style={styles.checkmark}>✓</Text>
      )}
    </TouchableOpacity>
  );

  const renderFontSizeOption = (fontSizeOption: typeof fontSizes[0]) => (
    <TouchableOpacity
      key={fontSizeOption.key}
      style={[
        styles.optionCard,
        fontSize === fontSizeOption.key && styles.selectedOption
      ]}
      onPress={() => setFontSize(fontSizeOption.key)}
    >
      <Text style={[
        styles.fontExample,
        {
          fontSize: fontSizeOption.key === 'small' ? 14 : 
                   fontSizeOption.key === 'medium' ? 18 : 22
        }
      ]}>
        {fontSizeOption.example}
      </Text>
      <Text style={[
        styles.optionText,
        fontSize === fontSizeOption.key && styles.selectedText
      ]}>
        {fontSizeOption.name}
      </Text>
      {fontSize === fontSizeOption.key && (
        <Text style={styles.checkmark}>✓</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[themeColors.primary, themeColors.primaryDark]}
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
          <Text style={styles.headerTitle}>⚙️ Configuración</Text>
          <Text style={styles.headerSubtitle}>
            Personaliza tu experiencia
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tema de colores */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>🎨 Tema de Color</Text>
            <Text style={styles.sectionDescription}>
              Elige el color principal de la aplicación
            </Text>
            <View style={styles.optionsGrid}>
              {themes.map(renderThemeOption)}
            </View>
          </Card>
        </Animated.View>

        {/* Idioma */}
        <Animated.View entering={FadeInDown.delay(400)}>
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>🌐 Idioma</Text>
            <Text style={styles.sectionDescription}>
              Selecciona tu idioma preferido
            </Text>
            <View style={styles.optionsGrid}>
              {languages.map(renderLanguageOption)}
            </View>
          </Card>
        </Animated.View>

        {/* Tamaño de letra */}
        <Animated.View entering={FadeInDown.delay(600)}>
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>🔤 Tamaño de Letra</Text>
            <Text style={styles.sectionDescription}>
              Ajusta el tamaño del texto para mayor comodidad
            </Text>
            <View style={styles.optionsGrid}>
              {fontSizes.map(renderFontSizeOption)}
            </View>
          </Card>
        </Animated.View>

        {/* Vista previa */}
        <Animated.View entering={FadeInDown.delay(800)}>
          <Card style={styles.previewCard}>
            <Text style={styles.previewTitle}>Vista Previa</Text>
            <View style={[styles.previewContent, { borderColor: themeColors.primary }]}>
              <Text style={[
                styles.previewText,
                { 
                  color: themeColors.primary,
                  fontSize: fontSize === 'small' ? 14 : 
                           fontSize === 'medium' ? 16 : 18
                }
              ]}>
                {getText('products.title')}
              </Text>
              <Text style={[
                styles.previewSubtext,
                { 
                  fontSize: fontSize === 'small' ? 12 : 
                           fontSize === 'medium' ? 14 : 16
                }
              ]}>
                {getText('products.subtitle')}
              </Text>
            </View>
          </Card>
        </Animated.View>

        {/* Botón guardar */}
        <Animated.View entering={FadeInDown.delay(1000)}>
          <Button
            title="Guardar Configuración"
            onPress={handleSaveSettings}
            loading={loading}
            style={[styles.saveButton, { backgroundColor: themeColors.primary }]}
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
  sectionCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  sectionDescription: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    lineHeight: 20,
  },
  
  // Opciones
  optionsGrid: {
    gap: Spacing.sm,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: {
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
  },
  optionText: {
    flex: 1,
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: Spacing.md,
  },
  selectedText: {
    color: Colors.primary,
  },
  checkmark: {
    fontSize: FontSizes.lg,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  
  // Tema
  themePreview: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  themeColor: {
    width: 20,
    height: 20,
    borderRadius: BorderRadius.sm,
  },
  
  // Idioma
  flagIcon: {
    fontSize: 24,
  },
  
  // Tamaño de letra
  fontExample: {
    fontWeight: 'bold',
    color: Colors.text,
    minWidth: 30,
    textAlign: 'center',
  },
  
  // Vista previa
  previewCard: {
    marginBottom: Spacing.lg,
  },
  previewTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  previewContent: {
    padding: Spacing.lg,
    borderWidth: 2,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  previewText: {
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  previewSubtext: {
    color: Colors.textSecondary,
  },
  
  // Botón guardar
  saveButton: {
    marginBottom: Spacing.xxl,
  },
});