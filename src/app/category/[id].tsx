import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ProductCard } from '../../components/ProductCard';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS, Product } from '../../data/products';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = CATEGORIES.find((item) => item.id === id);
  const categoryProducts = PRODUCTS.filter(
    (product) => product.categoryId === id
  );

  const handleAddProduct = (product: Product) => {
    Alert.alert(
      'Cart Coming Soon',
      `"${product.name}" (₹${product.price}) selected. Shopping cart checkout is not part of this milestone.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen
        options={{
          title: category?.name ?? 'Category',
          headerBackTitle: 'Home',
        }}
      />

      {!category ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorTitle}>Category not found</Text>
          <Text style={styles.errorSubtitle}>
            No campus category matches ID "{id ?? 'unknown'}". Use the back
            button to return to Home.
          </Text>
        </View>
      ) : (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <ProductCard product={item} onAdd={handleAddProduct} />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.headerBlock}>
              <Text style={styles.categoryTitle}>{category.name}</Text>
              <Text style={styles.countText}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'item' : 'items'} available
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.emptySubtitle}>
                {category.name} currently has 0 items stocked. Check back soon
                for new campus arrivals.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#DC2626',
    marginBottom: 8,
  },
  errorSubtitle: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 22,
  },
  listContent: {
    padding: 16,
  },
  headerBlock: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  countText: {
    fontSize: 14,
    color: '#64748B',
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
});