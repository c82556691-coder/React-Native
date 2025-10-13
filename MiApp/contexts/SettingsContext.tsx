import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AppTheme = 'blue' | 'green' | 'purple' | 'orange';
export type AppLanguage = 'es' | 'en';
export type FontSize = 'small' | 'medium' | 'large';

interface SettingsContextType {
  theme: AppTheme;
  language: AppLanguage;
  fontSize: FontSize;
  setTheme: (theme: AppTheme) => void;
  setLanguage: (language: AppLanguage) => void;
  setFontSize: (fontSize: FontSize) => void;
  getThemeColors: () => any;
  getText: (key: string) => string;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings debe ser usado dentro de un SettingsProvider');
  }
  return context;
};

// Temas de colores
const themes = {
  blue: {
    primary: '#007AFF',
    primaryDark: '#0056CC',
    secondary: '#5AC8FA',
  },
  green: {
    primary: '#34C759',
    primaryDark: '#248A3D',
    secondary: '#30D158',
  },
  purple: {
    primary: '#AF52DE',
    primaryDark: '#8E44AD',
    secondary: '#BF5AF2',
  },
  orange: {
    primary: '#FF9500',
    primaryDark: '#CC7700',
    secondary: '#FF9F0A',
  },
};

// Textos en diferentes idiomas
const texts = {
  es: {
    // Login
    'login.title': 'Iniciar Sesión',
    'register.title': 'Registrarse',
    'login.welcome': 'Bienvenido de vuelta',
    'register.welcome': 'Crea tu cuenta nueva',
    'login.email': 'Correo electrónico',
    'login.password': 'Contraseña',
    'login.name': 'Nombre completo',
    'login.button': 'Iniciar Sesión',
    'register.button': 'Registrarse',
    'login.switch': '¿No tienes cuenta? Regístrate',
    'register.switch': '¿Ya tienes cuenta? Inicia sesión',
    
    // Navegación
    'nav.products': 'Productos',
    'nav.orders': 'Pedidos',
    'nav.profile': 'Perfil',
    'nav.settings': 'Configuración',
    'nav.contact': 'Contacto',
    
    // Productos
    'products.title': 'Tienda Virtual',
    'products.subtitle': 'Descubre productos increíbles',
    'products.search': 'Buscar productos...',
    'products.add': 'Agregar al Carrito',
    
    // Carrito
    'cart.title': 'Mi Carrito',
    'cart.empty': 'Tu carrito está vacío',
    'cart.checkout': 'Proceder al Pago',
    'cart.total': 'Total',
    
    // Configuración
    'settings.theme': 'Tema de Color',
    'settings.language': 'Idioma',
    'settings.fontSize': 'Tamaño de Letra',
    'settings.small': 'Pequeño',
    'settings.medium': 'Mediano',
    'settings.large': 'Grande',
    
    // Otros
    'common.save': 'Guardar',
    'common.cancel': 'Cancelar',
    'common.add': 'Añadir',
    'common.edit': 'Editar',
    'common.delete': 'Eliminar',
  },
  en: {
    // Login
    'login.title': 'Sign In',
    'register.title': 'Sign Up',
    'login.welcome': 'Welcome back',
    'register.welcome': 'Create your new account',
    'login.email': 'Email address',
    'login.password': 'Password',
    'login.name': 'Full name',
    'login.button': 'Sign In',
    'register.button': 'Sign Up',
    'login.switch': "Don't have an account? Sign up",
    'register.switch': 'Already have an account? Sign in',
    
    // Navegación
    'nav.products': 'Products',
    'nav.orders': 'Orders',
    'nav.profile': 'Profile',
    'nav.settings': 'Settings',
    'nav.contact': 'Contact',
    
    // Productos
    'products.title': 'Virtual Store',
    'products.subtitle': 'Discover amazing products',
    'products.search': 'Search products...',
    'products.add': 'Add to Cart',
    
    // Carrito
    'cart.title': 'My Cart',
    'cart.empty': 'Your cart is empty',
    'cart.checkout': 'Proceed to Payment',
    'cart.total': 'Total',
    
    // Configuración
    'settings.theme': 'Color Theme',
    'settings.language': 'Language',
    'settings.fontSize': 'Font Size',
    'settings.small': 'Small',
    'settings.medium': 'Medium',
    'settings.large': 'Large',
    
    // Otros
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.add': 'Add',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
  },
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>('blue');
  const [language, setLanguageState] = useState<AppLanguage>('es');
  const [fontSize, setFontSizeState] = useState<FontSize>('medium');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('app_theme');
      const savedLanguage = await AsyncStorage.getItem('app_language');
      const savedFontSize = await AsyncStorage.getItem('app_fontSize');

      if (savedTheme) setThemeState(savedTheme as AppTheme);
      if (savedLanguage) setLanguageState(savedLanguage as AppLanguage);
      if (savedFontSize) setFontSizeState(savedFontSize as FontSize);
    } catch (error) {
      console.error('Error cargando configuración:', error);
    }
  };

  const setTheme = async (newTheme: AppTheme) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem('app_theme', newTheme);
  };

  const setLanguage = async (newLanguage: AppLanguage) => {
    setLanguageState(newLanguage);
    await AsyncStorage.setItem('app_language', newLanguage);
  };

  const setFontSize = async (newFontSize: FontSize) => {
    setFontSizeState(newFontSize);
    await AsyncStorage.setItem('app_fontSize', newFontSize);
  };

  const getThemeColors = () => {
    return themes[theme];
  };

  const getText = (key: string) => {
    return texts[language][key] || key;
  };

  return (
    <SettingsContext.Provider value={{
      theme,
      language,
      fontSize,
      setTheme,
      setLanguage,
      setFontSize,
      getThemeColors,
      getText,
    }}>
      {children}
    </SettingsContext.Provider>
  );
};