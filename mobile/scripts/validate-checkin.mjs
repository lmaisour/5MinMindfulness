/**
 * Lightweight validation smoke test (no Supabase required).
 * Run: node scripts/validate-checkin.mjs
 */
import { z } from 'zod';

const INTENTION_OPTIONS = [
  'Relaxation',
  'Stress Relief',
  'Gratitude',
  'Motivation',
  'Sleep',
  'Mindfulness',
];
const LEGACY_MOODS = ['Happy', 'Anxious', 'Sad', 'Hopeful', 'Tired', 'Excited'];
const MOOD_OPTIONS = [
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

const checkInSchema = z.object({
  name: z.string().trim().max(80).optional(),
  moods: z.array(z.enum(MOOD_OPTIONS)).min(1),
  energyLevel: z.number().int().min(1).max(10),
  focus: z.enum(INTENTION_OPTIONS),
  notes: z.string().trim().max(2000).optional(),
  duration: z.literal('5 minutes'),
});

const valid = checkInSchema.safeParse({
  moods: ['Anxious', 'Tired'],
  energyLevel: 3,
  focus: 'Stress Relief',
  duration: '5 minutes',
});

const expanded = checkInSchema.safeParse({
  moods: ['Calm', 'Overwhelmed', 'Restless', 'Content', 'Insecure', 'Unmotivated'],
  energyLevel: 4,
  focus: 'Mindfulness',
  duration: '5 minutes',
});

const invalidEnergy = checkInSchema.safeParse({
  moods: ['Happy'],
  energyLevel: 11,
  focus: 'Relaxation',
  duration: '5 minutes',
});

const invalidDuration = checkInSchema.safeParse({
  moods: ['Happy'],
  energyLevel: 5,
  focus: 'Relaxation',
  duration: '10 minutes',
});

const unknownMood = checkInSchema.safeParse({
  moods: ['Joyful'],
  energyLevel: 5,
  focus: 'Relaxation',
  duration: '5 minutes',
});

if (!valid.success) {
  console.error('Expected valid check-in to pass');
  process.exit(1);
}
if (!expanded.success) {
  console.error('Expected expanded moods to pass');
  process.exit(1);
}
if (LEGACY_MOODS.some((mood) => !MOOD_OPTIONS.includes(mood))) {
  console.error('Expected historical mood labels to remain valid');
  process.exit(1);
}
if (invalidEnergy.success) {
  console.error('Expected invalid energy to fail');
  process.exit(1);
}
if (invalidDuration.success) {
  console.error('Expected obsolete 10-minute duration to fail');
  process.exit(1);
}
if (unknownMood.success) {
  console.error('Expected unknown mood labels to fail');
  process.exit(1);
}

console.log('validate-checkin: ok');
