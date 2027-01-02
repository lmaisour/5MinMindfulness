export const CHECKIN_STEPS = [
  'name',
  'mood',
  'energy',
  'intention',
  'notes',
  'review',
] as const;

export type CheckInStep = (typeof CHECKIN_STEPS)[number];

export function trimmedName(value?: string | null): string | undefined {
  const name = value?.trim();
  return name ? name : undefined;
}

export function isGuestCheckIn(input: {
  userId?: string | null;
  isAnonymous: boolean;
}): boolean {
  return !input.userId || input.isAnonymous;
}

/** Guests may stay anonymous. Signed-in users are asked only when no saved name exists. */
export function shouldAskCheckInName(input: {
  isGuest: boolean;
  displayName?: string | null;
}): boolean {
  if (input.isGuest) return true;
  return !trimmedName(input.displayName);
}

export function checkInStartHref(input: {
  isGuest: boolean;
  displayName?: string | null;
}): '/check-in/name' | '/check-in/mood' {
  return shouldAskCheckInName(input) ? '/check-in/name' : '/check-in/mood';
}

export function checkInStepsFor(askName: boolean): readonly CheckInStep[] {
  return askName ? CHECKIN_STEPS : CHECKIN_STEPS.filter((step) => step !== 'name');
}

/**
 * Keep a typed guest name on the same session. Never carry a name across accounts,
 * and never invent one from email.
 */
export function draftNameForAccount(input: {
  switchedAccount: boolean;
  isGuest: boolean;
  displayName?: string | null;
  previousDraftName?: string | null;
}): string | undefined {
  const profileName = trimmedName(input.displayName);
  if (input.switchedAccount || !input.isGuest) {
    return profileName;
  }
  return trimmedName(input.previousDraftName) ?? profileName;
}
