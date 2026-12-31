import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../context/CartContext';

type FloatingCartBarProps = {
  /** Extra offset above the bottom edge (e.g., when sitting above a tab bar) */
  bottomOffset?: number;
};

export function FloatingCartBar({ bottomOffset = 0 }: FloatingCartBarProps) {
  const { totalItems, totalAmount } = useCart();
  const router = useRouter();

  if (totalItems === 0) {
    return null;
  }

  return (
    <View style={[styles.wrapper, { bottom: 16 + bottomOffset }]}>
      <Pressable
        style={styles.bar}
        onPress={() => router.push('/cart' as any)}
        accessibilityRole="button"
        accessibilityLabel={`View cart with ${totalItems} items totaling ${totalAmount.toFixed(2)} rupees`}
      >
        <View>
          <Text style={styles.itemCount}>
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </Text>
          <Text style={styles.totalAmount}>₹{totalAmount.toFixed(2)}</Text>
        </View>

        <Text style={styles.cta}>View Cart →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
  },
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  itemCount: {
    color: '#DBEAFE',
    fontSize: 12,
    fontWeight: '600',
  },
  totalAmount: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 1,
  },
  cta: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});