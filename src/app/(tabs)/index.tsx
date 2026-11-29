import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CategoryCard } from '../../components/CategoryCard';
import { CATEGORIES, Category } from '../../data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const router = useRouter();

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header Row */}
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.campusBadge}>
            <Text style={styles.campusText}>North Campus</Text>
          </View>
        </View>

        {/* Controlled Search Input */}
        <View style={styles.searchSection}>
          <View style={styles.searchRow}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, pens, snacks, bottles..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable
                style={styles.clearButton}
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>

          {searchQuery.trim().length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for: {searchQuery.trim()}
            </Text>
          )}
        </View>

        {/* Shop by Category Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionSubtitle}>
            Browse everyday campus essentials curated for lectures, labs, and
            hostel life. Select a category below to explore available items.
          </Text>
        </View>

        {/* 2-Column Data-Driven Category Grid */}
        <View style={styles.grid}>
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={handleCategoryPress}
            />
          ))}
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
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 8,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 8,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
  },
  tagline: {
    fontSize: 14,
    color: '#475569',
    marginTop: 2,
  },
  campusBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  campusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  searchSection: {
    marginBottom: 20,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 6,
    marginLeft: 8,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  searchPreview: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});