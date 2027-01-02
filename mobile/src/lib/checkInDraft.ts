export interface CheckInDraftFields {
  name?: string;
  moods: string[];
  energyLevel: number;
  focus?: string;
  notes?: string;
}

/** True when leaving would drop answers the person already entered. */
export function checkInDraftHasProgress(
  draft: CheckInDraftFields,
  savedName?: string,
): boolean {
  const typedName = draft.name?.trim() ?? '';
  const keptName = savedName?.trim() ?? '';
  const nameChanged = typedName.length > 0 && typedName !== keptName;
  return Boolean(
    nameChanged ||
      draft.moods.length > 0 ||
      draft.focus ||
      draft.notes?.trim() ||
      draft.energyLevel !== 5,
  );
}
