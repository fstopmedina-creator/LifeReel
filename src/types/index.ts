// LifeReel TypeScript Types

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: Date;
}

export interface Scene {
  id: string;
  title: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration: number; // in seconds
  recordedAt: Date;
  location?: string;
  weather?: string;
  mood?: string;
  transcript?: string;
  aiSummary?: string;
  chapterId: string;
  peopleMentioned?: string[];
  themes?: string[];
}

export interface Chapter {
  id: string;
  title: string;
  description?: string;
  aiNarrative?: string;
  startDate: Date;
  endDate?: Date;
  actId: string;
  scenes: Scene[];
  totalDuration: number; // in seconds
}

export interface Act {
  id: string;
  title: string;
  startYear: number;
  endYear?: number;
  chapters: Chapter[];
}

export interface LegacyContact {
  id: string;
  name: string;
  relationship: string;
  email: string;
  accessLevel: 'full' | 'partial';
}

export interface LegacySettings {
  contacts: LegacyContact[];
  welcomeVideoRecorded: boolean;
  triggerDays: number; // days of inactivity before transfer
}

export interface ContextItem {
  id: string;
  type: 'location' | 'calendar' | 'weather' | 'photos';
  icon: string;
  label: string;
}

export interface AIPrompt {
  id: string;
  text: string;
  basedOn?: string; // what context triggered this prompt
}

export interface SearchResult {
  scene: Scene;
  matchedText: string;
  chapterName: string;
}

export interface UserSettings {
  dailyReminderEnabled: boolean;
  dailyReminderTime: string; // HH:mm format
  defaultRecordingMode: 'video' | 'audio';
  videoQuality: '1080p' | '720p' | '480p';
  storageUsedGB: number;
  storageLimitGB: number;
}
