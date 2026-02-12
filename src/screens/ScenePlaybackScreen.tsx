import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme';

const ScenePlaybackScreen: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullTranscript, setShowFullTranscript] = useState(false);

  // Mock data
  const scene = {
    title: 'Evening walk in the park',
    date: 'Wednesday, February 12, 2026',
    time: '6:32 PM',
    duration: '3:24',
    location: 'Central Park, NYC',
    weather: '54°F, Partly Cloudy',
    mood: 'Reflective',
    aiSummary:
      'José took an evening walk through Central Park after a long day. He reflected on his meeting with David and mentioned feeling optimistic about the LifeReel project. He noticed the trees starting to change and thought about his daughter.',
    transcript: [
      { time: '0:00', text: "So I just got done with this walk through Central Park..." },
      { time: '0:12', text: "The park was really beautiful today, you know?" },
      { time: '0:24', text: "I had that meeting with David earlier and I've been thinking about it..." },
      { time: '0:45', text: "He had some really good ideas about the LifeReel project." },
      { time: '1:02', text: "I'm feeling pretty optimistic about where this is going." },
      { time: '1:18', text: "The trees are starting to change colors now..." },
      { time: '1:35', text: "It reminds me of when Sofia and I came here last fall." },
      { time: '2:00', text: "I should bring Maria here this weekend, she'd love it." },
      { time: '2:20', text: "Anyway, that's it for today. Feeling good." },
    ],
    peopleMentioned: ['David', 'Maria', 'Sofia'],
    themes: ['Nature', 'Work', 'Family'],
    chapter: 'Daily Life',
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Video Player */}
        <View style={styles.videoPlayer}>
          <TouchableOpacity
            style={styles.playButton}
            onPress={() => setIsPlaying(!isPlaying)}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={48}
              color={colors.text}
            />
          </TouchableOpacity>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '35%' }]} />
            </View>
            <Text style={styles.durationText}>{scene.duration}</Text>
          </View>
        </View>

        {/* Metadata */}
        <View style={styles.metadata}>
          <Text style={styles.sceneTitle}>{scene.title}</Text>
          <Text style={styles.sceneDate}>
            {scene.date} • {scene.time}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>📍</Text>
              <Text style={styles.metaText}>{scene.location}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>🌤</Text>
              <Text style={styles.metaText}>{scene.weather}</Text>
            </View>
          </View>

          <View style={styles.moodPill}>
            <Text style={styles.moodText}>{scene.mood}</Text>
          </View>
        </View>

        {/* AI Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="bulb" size={18} color={colors.primary} />
            <Text style={styles.summaryTitle}>AI Summary</Text>
          </View>
          <Text style={styles.summaryText}>{scene.aiSummary}</Text>
        </View>

        {/* Transcript */}
        <View style={styles.transcriptSection}>
          <TouchableOpacity
            style={styles.transcriptHeader}
            onPress={() => setShowFullTranscript(!showFullTranscript)}
          >
            <Text style={styles.transcriptTitle}>Full Transcript</Text>
            <Ionicons
              name={showFullTranscript ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>

          {showFullTranscript && (
            <View style={styles.transcriptContent}>
              {scene.transcript.map((line, index) => (
                <View key={index} style={styles.transcriptLine}>
                  <Text style={styles.transcriptTime}>{line.time}</Text>
                  <Text style={styles.transcriptText}>{line.text}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Tags & Connections */}
        <View style={styles.tagsSection}>
          <Text style={styles.tagsSectionTitle}>People Mentioned</Text>
          <View style={styles.tagsRow}>
            {scene.peopleMentioned.map((person) => (
              <View key={person} style={styles.personPill}>
                <View style={styles.personAvatar}>
                  <Text style={styles.personInitial}>{person[0]}</Text>
                </View>
                <Text style={styles.personName}>{person}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.tagsSectionTitle}>Themes</Text>
          <View style={styles.tagsRow}>
            {scene.themes.map((theme) => (
              <View key={theme} style={styles.themePill}>
                <Text style={styles.themeText}>{theme}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.tagsSectionTitle}>Chapter</Text>
          <TouchableOpacity style={styles.chapterLink}>
            <Ionicons name="film" size={16} color={colors.primary} />
            <Text style={styles.chapterLinkText}>{scene.chapter}</Text>
            <Text style={styles.chapterChange}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share-outline" size={22} color={colors.textSecondary} />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="pencil-outline" size={22} color={colors.textSecondary} />
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="trash-outline" size={22} color={colors.error} />
            <Text style={[styles.actionText, { color: colors.error }]}>Delete</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  videoPlayer: {
    height: 280,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  durationText: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  metadata: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sceneTitle: {
    fontSize: fontSize.xxl,
    color: colors.text,
    fontWeight: '700',
  },
  sceneDate: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaIcon: {
    fontSize: fontSize.md,
  },
  metaText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  moodPill: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    marginTop: spacing.md,
  },
  moodText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  summaryCard: {
    margin: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  summaryTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  summaryText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  transcriptSection: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  transcriptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  transcriptTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  transcriptContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  transcriptLine: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  transcriptTime: {
    width: 50,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontVariant: ['tabular-nums'],
  },
  transcriptText: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  tagsSection: {
    paddingHorizontal: spacing.lg,
  },
  tagsSectionTitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontWeight: '600',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  personPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingRight: spacing.md,
    paddingLeft: spacing.xs,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  personAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  personInitial: {
    fontSize: fontSize.sm,
    color: colors.background,
    fontWeight: '600',
  },
  personName: {
    fontSize: fontSize.sm,
    color: colors.text,
  },
  themePill: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  themeText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  chapterLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  chapterLinkText: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.primary,
  },
  chapterChange: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.xl,
    marginTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  actionButton: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  bottomSpacer: {
    height: 50,
  },
});

export default ScenePlaybackScreen;
