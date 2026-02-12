import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme';

const { width, height } = Dimensions.get('window');

const RecordScreen: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showPrompt, setShowPrompt] = useState(true);
  const [mode, setMode] = useState<'video' | 'audio'>('video');
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      // Auto-hide prompt after 5 seconds
      const promptTimeout = setTimeout(() => {
        setShowPrompt(false);
      }, 5000);

      return () => {
        clearInterval(interval);
        clearTimeout(promptTimeout);
      };
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRecordPress = () => {
    if (isRecording) {
      setIsRecording(false);
      setShowReview(true);
    } else {
      setIsRecording(true);
      setRecordingTime(0);
      setShowPrompt(true);
    }
  };

  const handleRetake = () => {
    setShowReview(false);
    setRecordingTime(0);
  };

  const handleUseThis = () => {
    setShowReview(false);
    setRecordingTime(0);
    // TODO: Save and navigate
  };

  if (showReview) {
    return (
      <SafeAreaView style={styles.container}>
        {/* Video Preview */}
        <View style={styles.previewArea}>
          <Ionicons name="play-circle" size={80} color={colors.textMuted} />
          <Text style={styles.previewDuration}>{formatTime(recordingTime)}</Text>
        </View>

        {/* Review Controls */}
        <View style={styles.reviewControls}>
          <TouchableOpacity style={styles.retakeButton} onPress={handleRetake}>
            <Ionicons name="refresh" size={20} color={colors.text} />
            <Text style={styles.retakeText}>Retake</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.useButton} onPress={handleUseThis}>
            <Ionicons name="checkmark" size={20} color={colors.background} />
            <Text style={styles.useText}>Use This</Text>
          </TouchableOpacity>
        </View>

        {/* Chapter Selection */}
        <View style={styles.chapterSection}>
          <Text style={styles.chapterLabel}>Add to Chapter</Text>
          <TouchableOpacity style={styles.chapterDropdown}>
            <Text style={styles.chapterText}>Unassigned</Text>
            <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Title Input */}
        <View style={styles.titleSection}>
          <Text style={styles.titleLabel}>Add a title</Text>
          <View style={styles.titleInput}>
            <Text style={styles.titlePlaceholder}>Evening recording...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Camera Viewfinder (Placeholder) */}
      <View style={styles.cameraView}>
        <Ionicons name="videocam-outline" size={60} color={colors.textMuted} />
        <Text style={styles.cameraPlaceholder}>Camera Preview</Text>
      </View>

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.closeButton}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.timerContainer}>
          {isRecording && <View style={styles.recordingDot} />}
          <Text style={[styles.timerText, isRecording && styles.timerRecording]}>
            {formatTime(recordingTime)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.modeToggle}
          onPress={() => setMode(mode === 'video' ? 'audio' : 'video')}
        >
          <Ionicons
            name={mode === 'video' ? 'videocam' : 'mic'}
            size={22}
            color={colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* AI Prompt Overlay */}
      {showPrompt && !isRecording && (
        <View style={styles.promptCard}>
          <View style={styles.promptHeader}>
            <Text style={styles.promptIcon}>💡</Text>
            <Text style={styles.promptTitle}>Your AI Director suggests talking about...</Text>
          </View>
          <Text style={styles.promptText}>
            "What happened at your meeting with David today?"
          </Text>
          <View style={styles.promptActions}>
            <TouchableOpacity style={styles.promptButton}>
              <Text style={styles.promptButtonText}>Next prompt</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.promptButton}
              onPress={() => setShowPrompt(false)}
            >
              <Text style={styles.promptButtonText}>Hide</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        <TouchableOpacity style={styles.thumbnailButton}>
          <View style={styles.thumbnail} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.recordButton, isRecording && styles.recordButtonActive]}
          onPress={handleRecordPress}
        >
          <View style={[styles.recordInner, isRecording && styles.recordInnerActive]} />
        </TouchableOpacity>

        <View style={styles.rightControls}>
          <TouchableOpacity style={styles.controlButton}>
            <Ionicons name="flash" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <Ionicons name="camera-reverse" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cameraView: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraPlaceholder: {
    color: colors.textMuted,
    marginTop: spacing.md,
    fontSize: fontSize.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  closeButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.recordingRed,
  },
  timerText: {
    fontSize: fontSize.xl,
    color: colors.text,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  timerRecording: {
    color: colors.recordingRed,
  },
  modeToggle: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: borderRadius.full,
  },
  promptCard: {
    position: 'absolute',
    top: 100,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: 'rgba(30, 34, 51, 0.95)',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  promptIcon: {
    fontSize: 18,
  },
  promptTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  promptText: {
    fontSize: fontSize.md,
    color: colors.text,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  promptActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  promptButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: borderRadius.sm,
  },
  promptButtonText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  bottomControls: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
  },
  thumbnailButton: {
    width: 48,
    height: 48,
  },
  thumbnail: {
    width: 48,
    height: 48,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.text,
  },
  recordButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'transparent',
    borderWidth: 4,
    borderColor: colors.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordButtonActive: {
    borderColor: colors.recordingRed,
  },
  recordInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.recordingRed,
  },
  recordInnerActive: {
    width: 32,
    height: 32,
    borderRadius: 6,
  },
  rightControls: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  controlButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Review Screen Styles
  previewArea: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewDuration: {
    fontSize: fontSize.xxl,
    color: colors.text,
    marginTop: spacing.md,
  },
  reviewControls: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
  },
  retakeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  retakeText: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  useButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
  },
  useText: {
    fontSize: fontSize.md,
    color: colors.background,
    fontWeight: '600',
  },
  chapterSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  chapterLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  chapterDropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chapterText: {
    fontSize: fontSize.md,
    color: colors.text,
  },
  titleSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  titleLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  titleInput: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  titlePlaceholder: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
});

export default RecordScreen;
