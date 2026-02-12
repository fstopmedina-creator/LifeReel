import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme';

// Mock data
const mockActs = [
  {
    id: '1',
    title: 'Early Life',
    years: '1990-2010',
    chapters: [
      {
        id: '1a',
        title: 'Growing Up in Miami',
        dateRange: '1990 - 2000',
        sceneCount: 3,
        totalMinutes: 12,
        narrative: 'The formative years in sunny Miami, filled with family gatherings and beach days...',
        thumbnails: ['', '', '', ''],
      },
      {
        id: '1b',
        title: 'College Years',
        dateRange: '2006 - 2010',
        sceneCount: 5,
        totalMinutes: 18,
        narrative: 'Four years of discovery, new friendships, and finding my passion...',
        thumbnails: ['', '', '', ''],
      },
    ],
  },
  {
    id: '2',
    title: 'Career & Family',
    years: '2010-Present',
    chapters: [
      {
        id: '2a',
        title: 'First Real Job',
        dateRange: '2010 - 2012',
        sceneCount: 4,
        totalMinutes: 15,
        narrative: 'Stepping into the professional world, learning the ropes...',
        thumbnails: ['', '', '', ''],
      },
      {
        id: '2b',
        title: 'Meeting Maria',
        dateRange: '2013 - 2014',
        sceneCount: 7,
        totalMinutes: 28,
        narrative: 'The story of how we met at that coffee shop on a rainy Tuesday...',
        thumbnails: ['', '', '', ''],
      },
      {
        id: '2c',
        title: 'Becoming a Father',
        dateRange: '2016 - 2018',
        sceneCount: 6,
        totalMinutes: 32,
        narrative: 'The most transformative chapter, welcoming Sofia into our lives...',
        thumbnails: ['', '', '', ''],
      },
    ],
  },
  {
    id: '3',
    title: 'Present Day',
    years: '2024-Present',
    chapters: [
      {
        id: '3a',
        title: 'Building LifeReel',
        dateRange: 'Jan 2024 - Present',
        sceneCount: 2,
        totalMinutes: 8,
        narrative: 'The journey of creating something meaningful...',
        thumbnails: ['', '', '', ''],
      },
      {
        id: '3b',
        title: 'Daily Life',
        dateRange: 'Feb 2024 - Present',
        sceneCount: 12,
        totalMinutes: 45,
        narrative: 'The everyday moments that make up a life well-lived...',
        thumbnails: ['', '', '', ''],
      },
    ],
  },
];

const LifeScriptScreen: React.FC = () => {
  const [selectedActId, setSelectedActId] = useState('3');

  const selectedAct = mockActs.find((act) => act.id === selectedActId);
  const totalChapters = mockActs.reduce((sum, act) => sum + act.chapters.length, 0);
  const totalScenes = mockActs.reduce(
    (sum, act) => sum + act.chapters.reduce((s, ch) => s + ch.sceneCount, 0),
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Your Life Script</Text>
          <Text style={styles.subtitle}>
            {mockActs.length} Acts • {totalChapters} Chapters • {totalScenes} Scenes
          </Text>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="pencil" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Act Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.actTabs}
        contentContainerStyle={styles.actTabsContent}
      >
        {mockActs.map((act) => (
          <TouchableOpacity
            key={act.id}
            style={[styles.actTab, selectedActId === act.id && styles.actTabActive]}
            onPress={() => setSelectedActId(act.id)}
          >
            <Text
              style={[styles.actTabTitle, selectedActId === act.id && styles.actTabTitleActive]}
            >
              {act.title}
            </Text>
            <Text
              style={[styles.actTabYears, selectedActId === act.id && styles.actTabYearsActive]}
            >
              {act.years}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Chapters */}
      <ScrollView style={styles.chaptersScroll} showsVerticalScrollIndicator={false}>
        {selectedAct?.chapters.map((chapter) => (
          <TouchableOpacity key={chapter.id} style={styles.chapterCard}>
            <View style={styles.chapterAccent} />
            <View style={styles.chapterContent}>
              <Text style={styles.chapterTitle}>{chapter.title}</Text>
              <Text style={styles.chapterDateRange}>{chapter.dateRange}</Text>
              <Text style={styles.chapterStats}>
                {chapter.sceneCount} scenes • {chapter.totalMinutes} min total
              </Text>
              <Text style={styles.chapterNarrative} numberOfLines={2}>
                {chapter.narrative}
              </Text>

              {/* Thumbnails Row */}
              <View style={styles.thumbnailsRow}>
                {chapter.thumbnails.map((_, index) => (
                  <View key={index} style={styles.miniThumbnail}>
                    <Ionicons name="image" size={12} color={colors.textMuted} />
                  </View>
                ))}
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Ionicons name="add" size={28} color={colors.background} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.title,
    color: colors.text,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  editButton: {
    padding: spacing.sm,
  },
  actTabs: {
    maxHeight: 70,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actTabsContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  actTab: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  actTabActive: {
    borderBottomColor: colors.primary,
  },
  actTabTitle: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    fontWeight: '600',
  },
  actTabTitleActive: {
    color: colors.primary,
  },
  actTabYears: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  actTabYearsActive: {
    color: colors.primaryLight,
  },
  chaptersScroll: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  chapterCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  chapterAccent: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: colors.primary,
  },
  chapterContent: {
    flex: 1,
    padding: spacing.lg,
  },
  chapterTitle: {
    fontSize: fontSize.lg,
    color: colors.text,
    fontWeight: '700',
  },
  chapterDateRange: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  chapterStats: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  chapterNarrative: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  thumbnailsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  miniThumbnail: {
    width: 40,
    height: 40,
    backgroundColor: colors.background,
    borderRadius: borderRadius.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 100,
    right: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default LifeScriptScreen;
