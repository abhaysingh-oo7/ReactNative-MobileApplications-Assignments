import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { AppState, Platform } from 'react-native';
import { supabase } from '../../utils/supabase';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === 'web' || !supabase) return;

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        supabase?.auth.startAutoRefresh();
      } else {
        supabase?.auth.stopAutoRefresh();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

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