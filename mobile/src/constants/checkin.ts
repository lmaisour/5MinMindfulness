import type { Intention, Mood } from '@/types';

export { CHECKIN_STEPS, type CheckInStep } from '@/lib/checkInFlow';

/** Existing labels stay unchanged so saved check-ins keep matching. */
export const MOOD_OPTIONS: Mood[] = [
  'Calm',
  'Happy',
  'Grateful',
  'Hopeful',
  'Excited',
  'Neutral',
  'Tired',
  'Overwhelmed',
  'Anxious',
  'Stressed',
  'Sad',
  'Lonely',
  'Frustrated',
  'Angry',
  'Ashamed',
  'Numb',
  'Confused',
  'Restless',
  'Content',
  'Insecure',
  'Unmotivated',
];

export const INTENTION_OPTIONS: Intention[] = [
  'Relaxation',
  'Stress Relief',
  'Gratitude',
  'Motivation',
  'Sleep',
  'Mindfulness',
];

export const INTENTION_COPY: Record<Intention, string> = {
  Relaxation: 'Soften the body and release what you no longer need to hold.',
  'Stress Relief': 'Ground gently and let thoughts move without chasing them.',
  Gratitude: 'Notice what feels meaningful, without forcing positivity.',
  Motivation: 'Find clarity and a kinder next step.',
  Sleep: 'Ease stimulation and give yourself permission to rest.',
  Mindfulness: 'Rest attention in the present, moment by moment.',
};

export const GENERATION_MESSAGES: Record<string, string> = {
  pending: 'Gathering your check-in…',
  generating_script: 'Reflecting on how you’re feeling…',
  generating_audio: 'Preparing your personalized guidance…',
  processing_audio: 'Bringing your meditation to life…',
  script_ready: 'Your script is ready. Preparing the narration…',
  ready: 'Your meditation is ready.',
  failed: 'Something interrupted the process.',
};
