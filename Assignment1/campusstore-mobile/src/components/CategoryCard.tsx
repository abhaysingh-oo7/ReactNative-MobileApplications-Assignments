import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
    >
      {!imageError ? (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={styles.fallbackBox}>
          <Text style={styles.fallbackText}>{category.name.slice(0, 2).toUpperCase()}</Text>
        </View>
      )}
      <View style={styles.labelContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {category.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.85,
    borderColor: '#2563EB',
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#E2E8F0',
  },
  fallbackBox: {
    width: '100%',
    height: 110,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  labelContainer: {
    padding: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
});