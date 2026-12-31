import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { CartItem } from '../types/cart';

type CartItemRowProps = {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const [imageError, setImageError] = useState(false);
  const { product, count } = item;
  const lineTotal = product.price * count;

  return (
    <View style={styles.row}>
      <View style={styles.imageContainer}>
        {imageError || !product.image ? (
          <View style={styles.fallbackBox}>
            <Text style={styles.fallbackText}>
              {product.name.slice(0, 2).toUpperCase()}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Pressable
            onPress={onRemove}
            style={styles.removeBtn}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${product.name} from cart`}
          >
            <Text style={styles.removeBtnText}>Remove</Text>
          </Pressable>
        </View>

        {product.quantity ? (
          <Text style={styles.packageQty}>{product.quantity}</Text>
        ) : null}

        <Text style={styles.unitPrice}>
          ₹{product.price.toFixed(2)} each
        </Text>

        <View style={styles.bottomRow}>
          <View style={styles.stepper}>
            <Pressable
              style={styles.stepperBtn}
              onPress={onDecrement}
              accessibilityRole="button"
              accessibilityLabel={`Decrease quantity of ${product.name}`}
            >
              <Text style={styles.stepperBtnText}>−</Text>
            </Pressable>

            <Text
              style={styles.countText}
              accessibilityLabel={`${count} in cart`}
            >
              {count}
            </Text>

            <Pressable
              style={styles.stepperBtn}
              onPress={onIncrement}
              accessibilityRole="button"
              accessibilityLabel={`Increase quantity of ${product.name}`}
            >
              <Text style={styles.stepperBtnText}>+</Text>
            </Pressable>
          </View>

          <Text style={styles.lineTotal}>₹{lineTotal.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 12,
  },
  imageContainer: {
    width: 72,
    height: 72,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
    marginRight: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DBEAFE',
  },
  fallbackText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  info: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  removeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: '#FEE2E2',
  },
  removeBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B91C1C',
  },
  packageQty: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  unitPrice: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
    overflow: 'hidden',
  },
  stepperBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  stepperBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    minWidth: 20,
    textAlign: 'center',
  },
  lineTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
});