/**
 * Check-in name reuse, account switching, and mood compatibility.
 * Run: node --experimental-strip-types scripts/validate-checkin-flow.mjs
 */
import {
  checkInStartHref,
  checkInStepsFor,
  draftNameForAccount,
  isGuestCheckIn,
  shouldAskCheckInName,
  trimmedName,
} from '../src/lib/checkInFlow.ts';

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

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const LEGACY_MOODS = ['Happy', 'Anxious', 'Sad', 'Hopeful', 'Tired', 'Excited'];
const REQUESTED_MOODS = [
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

assert(isGuestCheckIn({ userId: undefined, isAnonymous: false }), 'signed-out users stay guests');
assert(isGuestCheckIn({ userId: 'guest-1', isAnonymous: true }), 'anonymous sessions stay guests');
assert(!isGuestCheckIn({ userId: 'user-1', isAnonymous: false }), 'permanent sessions are signed in');

assert(
  shouldAskCheckInName({ isGuest: false, displayName: 'Luis' }) === false,
  'signed-in returning users skip the name step',
);
assert(
  checkInStartHref({ isGuest: false, displayName: 'Luis' }) === '/check-in/mood',
  'signed-in returning users start at mood',
);
assert(
  shouldAskCheckInName({ isGuest: false, displayName: '  ' }) === true,
  'signed-in users without a saved name are asked once',
);
assert(
  checkInStartHref({ isGuest: false, displayName: undefined }) === '/check-in/name',
  'signed-in users without a name start at the name step',
);
assert(
  shouldAskCheckInName({ isGuest: true, displayName: 'Luis' }) === true,
  'guests still see the optional name step',
);
assert(
  checkInStartHref({ isGuest: true, displayName: undefined }) === '/check-in/name',
  'guests start at the name step',
);

assert(
  draftNameForAccount({
    switchedAccount: false,
    isGuest: false,
    displayName: 'Luis',
    previousDraftName: 'Other',
  }) === 'Luis',
  'signed-in drafts reuse the current profile name',
);
assert(
  draftNameForAccount({
    switchedAccount: true,
    isGuest: false,
    displayName: undefined,
    previousDraftName: 'Luis',
  }) === undefined,
  'switching to an account without a name does not keep the previous name',
);
assert(
  draftNameForAccount({
    switchedAccount: true,
    isGuest: false,
    displayName: 'Maya',
    previousDraftName: 'Luis',
  }) === 'Maya',
  'switching accounts uses only the new profile name',
);
assert(
  draftNameForAccount({
    switchedAccount: false,
    isGuest: true,
    displayName: undefined,
    previousDraftName: 'Sam',
  }) === 'Sam',
  'a guest can keep the name typed in this session',
);
assert(
  draftNameForAccount({
    switchedAccount: true,
    isGuest: true,
    displayName: undefined,
    previousDraftName: 'Luis',
  }) === undefined,
  'a new guest session does not inherit the previous account name',
);
assert(trimmedName(' luis@example.com ') === 'luis@example.com', 'names are trimmed only');
assert(
  draftNameForAccount({
    switchedAccount: false,
    isGuest: false,
    displayName: undefined,
    previousDraftName: undefined,
  }) === undefined,
  'missing profile names are not inferred from email',
);

assert(checkInStepsFor(false)[0] === 'mood', 'skipping name makes mood the first step');
assert(checkInStepsFor(false).length === 5, 'signed-in returning check-in has five steps');
assert(checkInStepsFor(true)[0] === 'name', 'asked check-ins still start with name');
assert(checkInStepsFor(true).length === 6, 'guest check-in keeps six steps');

assert(
  LEGACY_MOODS.every((mood) => MOOD_OPTIONS.includes(mood)),
  'historical mood labels stay available',
);
assert(
  REQUESTED_MOODS.every((mood) => MOOD_OPTIONS.includes(mood)),
  'requested Step 2 emotions are present',
);
assert(new Set(MOOD_OPTIONS).size === MOOD_OPTIONS.length, 'mood labels are unique');

console.log('validate-checkin-flow: ok');
