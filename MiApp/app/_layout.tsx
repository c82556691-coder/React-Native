import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext';

export default function RootLayout() {
  return (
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
        </Stack>
        <StatusBar style="auto" />
        <Toast />
      </CartProvider>
    </AuthProvider>
  );
}
