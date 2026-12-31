import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { supabase, supabaseConfigError } from '../../../utils/supabase';
import { ProductCard } from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { Category } from '../../types/category';
import { Product } from '../../types/product';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();
  const categoryId = Array.isArray(id) ? id[0] : id;

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  const { addToCart, cartItems } = useCart();
  const totalSelectedUnits = cartItems.reduce(
    (sum, item) => sum + item.count,
    0
  );

  useEffect(() => {
    let isMounted = true;

    async function fetchCategoryAndProducts() {
      if (!categoryId || !/^\d+$/.test(categoryId)) {
        if (isMounted) {
          setNotFound(true);
          setLoading(false);
        }
        return;
      }

      if (supabaseConfigError || !supabase) {
        if (isMounted) {
          setErrorMessage(supabaseConfigError ?? 'Supabase client unavailable.');
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setErrorMessage(null);
      setNotFound(false);

      const numericCategoryId = Number(categoryId);

      const [categoryRes, productsRes] = await Promise.all([
        supabase
          .from('category')
          .select('id, name, image')
          .eq('id', numericCategoryId)
          .maybeSingle(),
        supabase
          .from('products')
          .select('id, category_id, name, price, quantity, image')
          .eq('category_id', numericCategoryId)
          .eq('is_available', true)
          .order('id', { ascending: true }),
      ]);

      if (!isMounted) return;

      if (categoryRes.error || productsRes.error) {
        setErrorMessage(
          categoryRes.error?.message ??
            productsRes.error?.message ??
            'Failed to load category data.'
        );
        setLoading(false);
        return;
      }

      if (!categoryRes.data) {
        setNotFound(true);
        setCategory(null);
        setProducts([]);
        setLoading(false);
        return;
      }

      setCategory({
        id: String(categoryRes.data.id),
        name: categoryRes.data.name,
        image: categoryRes.data.image,
      });

      const normalizedProducts: Product[] = (productsRes.data ?? []).map(
        (row) => ({
          id: String(row.id),
          categoryId: String(row.category_id),
          name: row.name,
          price: Number(row.price),
          quantity: row.quantity ?? '',
          image: row.image,
        })
      );

      setProducts(normalizedProducts);
      setLoading(false);
    }

    fetchCategoryAndProducts();

    return () => {
      isMounted = false;
    };
  }, [categoryId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredBox}>
          <ActivityIndicator size="large" color="#1D4ED8" />
          <Text style={styles.stateText}>Loading category items...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (errorMessage) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredBox}>
          <Text style={styles.errorTitle}>Unable to load products</Text>
          <Text style={styles.errorBody}>{errorMessage}</Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (notFound || !category) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredBox}>
          <Text style={styles.emptyTitle}>Category not found</Text>
          <Text style={styles.stateText}>
            The category you requested does not exist or was removed.
          </Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <Pressable style={styles.headerBack} onPress={() => router.back()}>
            <Text style={styles.headerBackText}>← Back</Text>
          </Pressable>
          <Text style={styles.itemCount}>
            {products.length} {products.length === 1 ? 'item' : 'items'}
          </Text>
        </View>

        <Text style={styles.categoryTitle}>{category.name}</Text>
        <Text style={styles.categorySubtitle}>
          Available items in {category.name}
        </Text>

        <View style={styles.cartTestBadge}>
          <Text style={styles.cartTestText}>
            Cart Test: {totalSelectedUnits} unit
            {totalSelectedUnits === 1 ? '' : 's'} ({cartItems.length} row
            {cartItems.length === 1 ? '' : 's'})
          </Text>
        </View>

        {products.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No products available</Text>
            <Text style={styles.stateText}>
              There are currently no active items listed in this category.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
            {products.length % 2 === 1 && <View style={styles.gridSpacer} />}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerBack: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  headerBackText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  itemCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  categorySubtitle: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
    marginBottom: 16,
  },
  cartTestBadge: {
    backgroundColor: '#DBEAFE',
    borderWidth: 1,
    borderColor: '#93C5FD',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 14,
  },
  cartTestText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E40AF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridSpacer: {
    width: '48%',
  },
  centeredBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  stateText: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    marginTop: 6,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 4,
  },
  errorBody: {
    fontSize: 13,
    color: '#991B1B',
    textAlign: 'center',
    marginBottom: 16,
  },
  backButton: {
    marginTop: 14,
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});