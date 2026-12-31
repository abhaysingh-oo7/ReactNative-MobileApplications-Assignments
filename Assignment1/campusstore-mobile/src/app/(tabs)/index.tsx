import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { supabase, supabaseConfigError } from '../../../utils/supabase';
import { CategoryCard } from '../../components/CategoryCard';
import { FloatingCartBar } from '../../components/FloatingCartBar';
import { useCart } from '../../context/CartContext';
import { Category } from '../../types/category';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { totalItems } = useCart();

  useEffect(() => {
    let isMounted = true;

    async function fetchCategories() {
      if (supabaseConfigError || !supabase) {
        if (isMounted) {
          setErrorMessage(supabaseConfigError ?? 'Supabase client unavailable.');
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setErrorMessage(null);

      const { data, error } = await supabase
        .from('category')
        .select('id, name, image')
        .order('id', { ascending: true });

      if (!isMounted) return;

      if (error) {
        setErrorMessage(error.message);
        setCategories([]);
      } else {
        const normalized: Category[] = (data ?? []).map((row) => ({
          id: String(row.id),
          name: row.name,
          image: row.image,
        }));
        setCategories(normalized);
      }
      setLoading(false);
    }

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          totalItems > 0 && styles.scrollContentWithBar,
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brandTitle}>CampusStore</Text>
            <Text style={styles.subtitle}>Ready for your next class</Text>
          </View>
          <Pressable
            style={styles.badge}
            onPress={() => router.push('/signup' as any)}
            accessibilityRole="button"
            accessibilityLabel="Open account sign up or sign in"
          >
            <Text style={styles.badgeText}>Account</Text>
          </Pressable>
        </View>

        {/* Controlled Search Input */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, pens, snacks, bottles..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery}</Text>
        )}

        {/* Section Intro */}
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionDescription}>
          Browse everyday campus essentials curated for lectures, labs, and
          hostel life. Select a category below to explore available items.
        </Text>

        {/* Conditional States: Loading, Error, Empty, or Live Grid */}
        {loading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator size="large" color="#1D4ED8" />
            <Text style={styles.stateText}>Loading campus categories...</Text>
          </View>
        ) : errorMessage ? (
          <View style={[styles.stateBox, styles.errorBox]}>
            <Text style={styles.errorTitle}>Unable to load categories</Text>
            <Text style={styles.errorBody}>{errorMessage}</Text>
          </View>
        ) : categories.length === 0 ? (
          <View style={styles.stateBox}>
            <Text style={styles.stateTitle}>No categories available</Text>
            <Text style={styles.stateText}>
              The campus catalogue is currently empty. Check back soon.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={handleCategoryPress}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <FloatingCartBar />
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
  scrollContentWithBar: {
    paddingBottom: 96,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: '#0F172A',
  },
  clearButton: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  searchPreview: {
    fontSize: 13,
    color: '#1D4ED8',
    fontWeight: '600',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: '#475569',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  stateBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  errorBox: {
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  stateText: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 4,
  },
  errorBody: {
    fontSize: 13,
    color: '#991B1B',
    textAlign: 'center',
  },
});