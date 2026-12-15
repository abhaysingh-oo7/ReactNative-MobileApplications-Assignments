import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

export default function TabTwoScreen() {
  const [categoryCount, setCategoryCount] = useState<number>(0);
  const [productCount, setProductCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchStats() {
      if (supabaseConfigError || !supabase) {
        if (isMounted) {
          setErrorMessage(supabaseConfigError ?? 'Supabase client unavailable.');
          setLoading(false);
        }
        return;
      }

      const [catRes, prodRes] = await Promise.all([
        supabase.from('category').select('id', { count: 'exact', head: true }),
        supabase
          .from('products')
          .select('id', { count: 'exact', head: true })
          .eq('is_available', true),
      ]);

      if (!isMounted) return;

      if (catRes.error || prodRes.error) {
        setErrorMessage(
          catRes.error?.message ?? prodRes.error?.message ?? 'Failed to load summary.'
        );
      } else {
        setCategoryCount(catRes.count ?? 0);
        setProductCount(prodRes.count ?? 0);
      }
      setLoading(false);
    }

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>CampusStore Info</Text>
        <Text style={styles.subtitle}>Live North Campus Catalogue Status</Text>

        {loading ? (
          <View style={styles.card}>
            <ActivityIndicator size="small" color="#1D4ED8" />
            <Text style={styles.bodyText}>Syncing live catalogue...</Text>
          </View>
        ) : errorMessage ? (
          <View style={[styles.card, styles.errorCard]}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : (
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{categoryCount}</Text>
              <Text style={styles.statLabel}>Categories</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{productCount}</Text>
              <Text style={styles.statLabel}>Available Items</Text>
            </View>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardHeading}>Pickup & Hours</Text>
          <Text style={styles.bodyText}>
            North Campus Student Center • Mon–Sat, 8:30 AM – 9:30 PM
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statBox: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  statLabel: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  bodyText: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  errorCard: {
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
  },
  errorText: {
    fontSize: 13,
    color: '#B91C1C',
  },
});