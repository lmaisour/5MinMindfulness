/**
 * Check-in draft progress helper. No network required.
 * Run: node --experimental-strip-types scripts/validate-checkin-draft.mjs
 */
import { checkInDraftHasProgress } from '../src/lib/checkInDraft.ts';

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const empty = { moods: [], energyLevel: 5 };

assert(!checkInDraftHasProgress(empty), 'empty draft is not progress');
assert(
  !checkInDraftHasProgress({ ...empty, name: 'Ada' }, 'Ada'),
  'saved display name alone is not unfinished progress',
);
assert(
  checkInDraftHasProgress({ ...empty, name: 'Sam' }, 'Ada'),
  'changed name is progress',
);
assert(
  checkInDraftHasProgress({ ...empty, moods: ['Tired'] }),
  'mood selection is progress',
);
assert(
  checkInDraftHasProgress({ ...empty, energyLevel: 3 }),
  'energy change is progress',
);
assert(
  checkInDraftHasProgress({ ...empty, focus: 'Sleep' }),
  'intention is progress',
);
assert(
  checkInDraftHasProgress({ ...empty, notes: 'Long day' }),
  'notes are progress',
);
assert(
  !checkInDraftHasProgress({ ...empty, notes: '   ' }),
  'blank notes are not progress',
);

console.log('check-in draft checks passed');
