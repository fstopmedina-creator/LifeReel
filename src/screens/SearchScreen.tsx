import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme';

const filters = ['All', 'People', 'Places', 'Themes', 'Chapters'];

const mockSearchResults = [
  {
    id: '1',
    title: 'Evening walk in the park',
    date: 'Feb 12, 2026',
    chapter: 'Daily Life',
    matchedText: '...walked through Central Park today, the trees were beautiful...',
  },
  {
    id: '2',
    title: 'Morning jog reflection',
    date: 'Feb 10, 2026',
    chapter: 'Daily Life',
    matchedText: '...decided to go to the park early morning, nobody was there...',
  },
  {
    id: '3',
    title: 'Picnic with Sofia',
    date: 'Jan 28, 2026',
    chapter: 'Daily Life',
    matchedText: '...set up the blanket near the park entrance, Sofia loved it...',
  },
];

const SearchScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text.length > 0) {
      setHasSearched(true);
    } else {
      setHasSearched(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search your life story..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersScroll}
          contentContainerStyle={styles.filtersContent}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterPill, activeFilter === filter && styles.filterPillActive]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter && styles.filterTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!hasSearched ? (
          <>
            {/* Browse By Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Browse by</Text>

              <BrowseItem
                icon="people"
                title="People"
                subtitle="12 people in your story"
              />
              <BrowseItem
                icon="location"
                title="Places"
                subtitle="8 meaningful places"
              />
              <BrowseItem
                icon="pricetag"
                title="Themes"
                subtitle="15 themes detected"
              />
              <BrowseItem
                icon="happy"
                title="Emotions"
                subtitle="Browse by mood"
              />
            </View>

            {/* On This Day */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>On This Day</Text>
              <TouchableOpacity style={styles.onThisDayCard}>
                <View style={styles.onThisDayThumbnail}>
                  <Ionicons name="play-circle" size={32} color={colors.textMuted} />
                </View>
                <View style={styles.onThisDayContent}>
                  <Text style={styles.onThisDayLabel}>1 year ago</Text>
                  <Text style={styles.onThisDayTitle}>Weekend trip to the mountains</Text>
                  <Text style={styles.onThisDayDate}>February 12, 2025</Text>
                </View>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            {/* Search Results */}
            <View style={styles.section}>
              <Text style={styles.resultsCount}>
                {mockSearchResults.length} results for "{searchQuery}"
              </Text>

              {/* Group by chapter */}
              <Text style={styles.chapterHeader}>Daily Life</Text>
              {mockSearchResults.map((result) => (
                <TouchableOpacity key={result.id} style={styles.resultCard}>
                  <View style={styles.resultThumbnail}>
                    <Ionicons name="play" size={16} color={colors.textMuted} />
                  </View>
                  <View style={styles.resultContent}>
                    <Text style={styles.resultTitle}>{result.title}</Text>
                    <Text style={styles.resultDate}>{result.date}</Text>
                    <Text style={styles.resultMatch} numberOfLines={2}>
                      {result.matchedText.split(searchQuery).map((part, i, arr) => (
                        <Text key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <Text style={styles.highlightedText}>{searchQuery}</Text>
                          )}
                        </Text>
                      ))}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

interface BrowseItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
}

const BrowseItem: React.FC<BrowseItemProps> = ({ icon, title, subtitle }) => (
  <TouchableOpacity style={styles.browseItem}>
    <View style={styles.browseIcon}>
      <Ionicons name={icon} size={22} color={colors.primary} />
    </View>
    <View style={styles.browseContent}>
      <Text style={styles.browseTitle}>{title}</Text>
      <Text style={styles.browseSubtitle}>{subtitle}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
  },
  filtersScroll: {
    marginTop: spacing.md,
  },
  filtersContent: {
    gap: spacing.sm,
  },
  filterPill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterPillActive: {
    backgroundColor: colors.primary + '20',
    borderColor: colors.primary,
  },
  filterText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  section: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  browseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  browseIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  browseContent: {
    flex: 1,
  },
  browseTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  browseSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  onThisDayCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary + '40',
  },
  onThisDayThumbnail: {
    width: 80,
    height: 80,
    backgroundColor: colors.background,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  onThisDayContent: {
    flex: 1,
    justifyContent: 'center',
  },
  onThisDayLabel: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  onThisDayTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  onThisDayDate: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  resultsCount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  chapterHeader: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  resultCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resultThumbnail: {
    width: 60,
    height: 60,
    backgroundColor: colors.background,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  resultContent: {
    flex: 1,
  },
  resultTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  resultDate: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  resultMatch: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  highlightedText: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default SearchScreen;
