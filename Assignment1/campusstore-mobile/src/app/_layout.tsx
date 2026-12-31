import { Stack } from 'expo-router';
import React from 'react';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart' }} />
        <Stack.Screen
          name="order-confirmed"
          options={{ title: 'Order Confirmed', headerBackVisible: false }}
        />
        <Stack.Screen
          name="signup"
          options={{ title: 'Account', headerShown: false }}
        />
        <Stack.Screen name="profile" options={{ title: 'Profile' }} />
      </Stack>
    </CartProvider>
  );
}