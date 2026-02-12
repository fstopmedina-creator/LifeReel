import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { format } from 'date-fns';

const TodayScreen: React.FC = () => {
  const today = new Date();
  const greeting = getGreeting();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.dateText}>{format(today, 'EEEE, MMMM d')}</Text>
          <Text style={styles.greetingText}>{greeting}, José</Text>
          <View style={styles.weatherRow}>
            <Ionicons name="partly-sunny" size={16} color={colors.textSecondary} />
            <Text style={styles.weatherText}>54°F, Partly Cloudy</Text>
            <View style={styles.streakBadge}>
              <Text style={styles.streakText}>🔥 12 day streak</Text>
            </View>
          </View>
        </View>

        {/* AI Director Card */}
        <View style={styles.aiCard}>
          <View style={styles.aiCardHeader}>
            <Ionicons name="bulb" size={18} color={colors.primary} />
            <Text style={styles.aiCardTitle}>Your AI Director suggests...</Text>
          </View>
          <Text style={styles.aiPromptText}>
            "You visited a new restaurant today and your calendar shows a meeting with David. Anything worth capturing?"
          </Text>
          <TouchableOpacity style={styles.recordNowButton}>
            <Ionicons name="videocam" size={16} color={colors.background} />
            <Text style={styles.recordNowText}>Record Now</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Context */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Context</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.contextScroll}>
            <ContextPill icon="📍" label="Central Park" />
            <ContextPill icon="📅" label="Meeting with David" />
            <ContextPill icon="🌤" label="54°F Partly Cloudy" />
            <ContextPill icon="📸" label="3 photos taken" />
          </ScrollView>
        </View>

        {/* Recent Scenes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Scenes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <SceneCard
            title="Evening walk in the park"
            time="Today, 6:32 PM"
            duration="3:24"
            mood="Reflective"
            summary="Walked through Central Park, thinking about the meeting..."
          />
          <SceneCard
            title="Morning coffee thoughts"
            time="Today, 8:15 AM"
            duration="2:48"
            mood="Energized"
            summary="Starting the day with some ideas about the project..."
          />
          <SceneCard
            title="Dinner with Maria"
            time="Yesterday, 7:45 PM"
            duration="5:12"
            mood="Grateful"
            summary="Celebrated our anniversary at the new Italian place..."
          />
        </View>
      </ScrollView>

      {/* Floating Record Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Ionicons name="videocam" size={28} color={colors.background} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const ContextPill: React.FC<{ icon: string; label: string }> = ({ icon, label }) => (
  <View style={styles.contextPill}>
    <Text style={styles.contextIcon}>{icon}</Text>
    <Text style={styles.contextLabel}>{label}</Text>
  </View>
);

interface SceneCardProps {
  title: string;
  time: string;
  duration: string;
  mood: string;
  summary: string;
}

const SceneCard: React.FC<SceneCardProps> = ({ title, time, duration, mood, summary }) => (
  <TouchableOpacity style={styles.sceneCard}>
    <View style={styles.sceneThumbnail}>
      <Ionicons name="play-circle" size={32} color={colors.textMuted} />
    </View>
    <View style={styles.sceneContent}>
      <Text style={styles.sceneTitle}>{title}</Text>
      <View style={styles.sceneMetaRow}>
        <Text style={styles.sceneTime}>{time}</Text>
        <Text style={styles.sceneDuration}>{duration}</Text>
      </View>
      <View style={styles.moodPill}>
        <Text style={styles.moodText}>{mood}</Text>
      </View>
      <Text style={styles.sceneSummary} numberOfLines={1}>{summary}</Text>
    </View>
  </TouchableOpacity>
);

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  dateText: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: '600',
  },
  greetingText: {
    fontSize: fontSize.title,
    color: colors.text,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  weatherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  weatherText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  streakBadge: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginLeft: spacing.sm,
  },
  streakText: {
    fontSize: fontSize.xs,
    color: colors.primaryLight,
  },
  aiCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  aiCardTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  aiPromptText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  recordNowButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
  },
  recordNowText: {
    fontSize: fontSize.md,
    color: colors.background,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    color: colors.text,
    fontWeight: '600',
  },
  seeAllText: {
    fontSize: fontSize.sm,
    color: colors.primary,
  },
  contextScroll: {
    marginTop: spacing.sm,
  },
  contextPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    gap: spacing.xs,
  },
  contextIcon: {
    fontSize: fontSize.sm,
  },
  contextLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  sceneCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sceneThumbnail: {
    width: 80,
    height: 80,
    backgroundColor: colors.background,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  sceneContent: {
    flex: 1,
  },
  sceneTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  sceneMetaRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  sceneTime: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
  sceneDuration: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
  moodPill: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  moodText: {
    fontSize: fontSize.xs,
    color: colors.primary,
  },
  sceneSummary: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 100,
    right: spacing.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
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

export default TodayScreen;
