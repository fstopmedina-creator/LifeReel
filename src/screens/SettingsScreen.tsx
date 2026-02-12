import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme';

const SettingsScreen: React.FC = () => {
  const [dailyReminder, setDailyReminder] = useState(true);
  const [recordingMode, setRecordingMode] = useState<'video' | 'audio'>('video');
  const [videoQuality, setVideoQuality] = useState<'1080p' | '720p' | '480p'>('1080p');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.title}>Settings</Text>

        {/* Profile Section */}
        <View style={styles.section}>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>J</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>José</Text>
              <Text style={styles.profileEmail}>jose@example.com</Text>
            </View>
            <TouchableOpacity style={styles.editProfileButton}>
              <Text style={styles.editProfileText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Journaling Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Journaling Preferences</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Daily Reminder</Text>
              <Text style={styles.settingValue}>9:00 PM</Text>
            </View>
            <Switch
              value={dailyReminder}
              onValueChange={setDailyReminder}
              trackColor={{ false: colors.border, true: colors.primary + '50' }}
              thumbColor={dailyReminder ? colors.primary : colors.textMuted}
            />
          </View>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Default Recording Mode</Text>
              <Text style={styles.settingValue}>{recordingMode === 'video' ? 'Video' : 'Audio Only'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Video Quality</Text>
              <Text style={styles.settingValue}>{videoQuality}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Legacy Mode Section */}
        <View style={styles.section}>
          <View style={styles.legacySectionHeader}>
            <Ionicons name="heart" size={18} color={colors.primary} />
            <Text style={styles.sectionTitle}>Legacy Mode</Text>
          </View>
          <Text style={styles.legacyDescription}>
            Choose who will receive your documentary
          </Text>

          <View style={styles.legacyCard}>
            <TouchableOpacity style={styles.legacyRow}>
              <View style={styles.legacyIcon}>
                <Ionicons name="people" size={20} color={colors.primary} />
              </View>
              <View style={styles.legacyInfo}>
                <Text style={styles.legacyLabel}>Legacy Contacts</Text>
                <Text style={styles.legacyValue}>2 contacts set</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>

            <View style={styles.legacyDivider} />

            <TouchableOpacity style={styles.legacyRow}>
              <View style={styles.legacyIcon}>
                <Ionicons name="videocam" size={20} color={colors.primary} />
              </View>
              <View style={styles.legacyInfo}>
                <Text style={styles.legacyLabel}>Welcome Video</Text>
                <Text style={styles.legacyValue}>Record a greeting for your family</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>

            <View style={styles.legacyDivider} />

            <TouchableOpacity style={styles.legacyRow}>
              <View style={styles.legacyIcon}>
                <Ionicons name="time" size={20} color={colors.primary} />
              </View>
              <View style={styles.legacyInfo}>
                <Text style={styles.legacyLabel}>Legacy Trigger</Text>
                <Text style={styles.legacyValue}>Transfer after 90 days of inactivity</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>

            <View style={styles.legacyDivider} />

            <TouchableOpacity style={styles.legacyRow}>
              <View style={styles.legacyIcon}>
                <Ionicons name="eye" size={20} color={colors.primary} />
              </View>
              <View style={styles.legacyInfo}>
                <Text style={styles.legacyLabel}>Preview Legacy Mode</Text>
                <Text style={styles.legacyValue}>See what your family will experience</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Storage */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Storage</Text>

          <View style={styles.storageCard}>
            <View style={styles.storageInfo}>
              <Text style={styles.storageUsed}>12.4 GB</Text>
              <Text style={styles.storageTotal}> of 200 GB</Text>
            </View>
            <View style={styles.storageBar}>
              <View style={[styles.storageProgress, { width: '6.2%' }]} />
            </View>
            <TouchableOpacity>
              <Text style={styles.manageStorageText}>Manage Storage</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>

          <TouchableOpacity style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>App Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Privacy Policy</Text>
            <Ionicons name="open-outline" size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Terms of Service</Text>
            <Ionicons name="open-outline" size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Export My Data</Text>
            <Ionicons name="download-outline" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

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
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontSize: fontSize.title,
    color: colors.text,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: fontSize.xxl,
    color: colors.background,
    fontWeight: '700',
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  profileName: {
    fontSize: fontSize.lg,
    color: colors.text,
    fontWeight: '600',
  },
  profileEmail: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  editProfileButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary + '20',
    borderRadius: borderRadius.sm,
  },
  editProfileText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: fontSize.md,
    color: colors.text,
  },
  settingValue: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  legacySectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  legacyDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  legacyCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.primary + '30',
    overflow: 'hidden',
  },
  legacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  legacyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  legacyInfo: {
    flex: 1,
  },
  legacyLabel: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '500',
  },
  legacyValue: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  legacyDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  storageCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  storageInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.md,
  },
  storageUsed: {
    fontSize: fontSize.xl,
    color: colors.text,
    fontWeight: '700',
  },
  storageTotal: {
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
  storageBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: spacing.md,
  },
  storageProgress: {
    height: 8,
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  manageStorageText: {
    fontSize: fontSize.sm,
    color: colors.primary,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  aboutLabel: {
    fontSize: fontSize.md,
    color: colors.text,
  },
  aboutValue: {
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
  signOutButton: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginTop: spacing.lg,
  },
  signOutText: {
    fontSize: fontSize.md,
    color: colors.error,
    fontWeight: '600',
  },
  bottomSpacer: {
    height: 100,
  },
});

export default SettingsScreen;
