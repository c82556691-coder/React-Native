import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext';
import { SettingsProvider } from '../contexts/SettingsContext';
import { FeedbackProvider } from '../contexts/FeedbackContext';

export default function RootLayout() {
  return (
    <SettingsProvider>
      <FeedbackProvider>
        <AuthProvider>
          <CartProvider>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="login" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen 
                name="cart" 
                options={{
                  headerShown: true,
                  title: 'Mi Carrito',
                  headerStyle: {
                    backgroundColor: '#007AFF',
                  },
                  headerTintColor: 'white',
                  headerTitleStyle: {
                    fontWeight: 'bold',
                  },
                }}
              />
              <Stack.Screen 
                name="checkout" 
                options={{
                  headerShown: true,
                  title: 'Finalizar Compra',
                  headerStyle: {
                    backgroundColor: '#007AFF',
                  },
                  headerTintColor: 'white',
                  headerTitleStyle: {
                    fontWeight: 'bold',
                  },
                }}
              />
              <Stack.Screen name="personal-info" options={{ headerShown: false }} />
              <Stack.Screen name="addresses" options={{ headerShown: false }} />
              <Stack.Screen name="payment-methods" options={{ headerShown: false }} />
              <Stack.Screen name="settings" options={{ headerShown: false }} />
              <Stack.Screen name="support" options={{ headerShown: false }} />
              <Stack.Screen name="contact" options={{ headerShown: false }} />
              <Stack.Screen name="feedback" options={{ headerShown: false }} />
            </Stack>
            <StatusBar style="auto" />
            <Toast />
          </CartProvider>
        </AuthProvider>
      </FeedbackProvider>
    </SettingsProvider>
  );
}
