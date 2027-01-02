import type { MeditationDurationLabel } from '@/constants/meditation';

export type Mood =
  | 'Calm'
  | 'Happy'
  | 'Grateful'
  | 'Hopeful'
  | 'Excited'
  | 'Neutral'
  | 'Tired'
  | 'Overwhelmed'
  | 'Anxious'
  | 'Stressed'
  | 'Sad'
  | 'Lonely'
  | 'Frustrated'
  | 'Angry'
  | 'Ashamed'
  | 'Numb'
  | 'Confused'
  | 'Restless'
  | 'Content'
  | 'Insecure'
  | 'Unmotivated';

export type Intention =
  | 'Relaxation'
  | 'Stress Relief'
  | 'Gratitude'
  | 'Motivation'
  | 'Sleep'
  | 'Mindfulness';

export type MeditationStatus =
  | 'pending'
  | 'generating_script'
  | 'script_ready'
  | 'generating_audio'
  | 'processing_audio'
  | 'ready'
  | 'failed';

export type MeditationDuration = MeditationDurationLabel;

export interface CheckInPayload {
  name?: string;
  moods: Mood[];
  energyLevel: number;
  focus: Intention;
  duration: MeditationDuration;
  notes?: string;
}

export interface Meditation {
  id: string;
  checkinId: string;
  title: string;
  intention: Intention;
  createdAt: string;
  targetDurationSeconds: number;
  actualDurationSeconds: number;
  status: MeditationStatus;
  moods: Mood[];
  energyLevel: number;
  notes?: string;
  downloaded: boolean;
}

export interface ListeningSession {
  id: string;
  meditationId: string;
  startedAt: string;
  completedAt?: string;
  listenedSeconds: number;
}

export interface UserProfile {
  displayName?: string;
  personalizationEnabled: boolean;
  notificationsEnabled: boolean;
  isGuest: boolean;
}

export interface InsightsSummary {
  totalMeditations: number;
  totalMinutesListened: number;
  sessionsThisWeek: number;
  moodCounts: Partial<Record<Mood, number>>;
  averageEnergyByDay: { label: string; value: number }[];
  intentionCounts: Partial<Record<Intention, number>>;
}
