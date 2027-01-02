import { useRouter } from 'expo-router';
import { Alert } from 'react-native';

import { useAppState } from '@/context/AppStateContext';
import { checkInDraftHasProgress } from '@/lib/checkInDraft';
import { checkInStartHref, isGuestCheckIn } from '@/lib/checkInFlow';
import { useAuth } from '@/providers/AuthProvider';

export function useBeginCheckIn() {
  const router = useRouter();
  const auth = useAuth();
  const { draft, profile, resetDraft } = useAppState();

  return async () => {
    try {
      const session = auth.configured ? await auth.ensureAnonymous() : auth.session;
      const user = session?.user ?? auth.user;
      const startHref = checkInStartHref({
        isGuest: isGuestCheckIn({
          userId: user?.id,
          isAnonymous: Boolean(user?.is_anonymous),
        }),
        displayName: auth.displayName ?? profile.displayName,
      });
      const openCheckIn = () => router.push(startHref);

      if (checkInDraftHasProgress(draft, profile.displayName)) {
        Alert.alert(
          'Continue your check-in?',
          'Your earlier answers are still here.',
          [
            {
              text: 'Start over',
              style: 'destructive',
              onPress: () => {
                resetDraft();
                openCheckIn();
              },
            },
            { text: 'Continue', onPress: openCheckIn },
          ],
        );
        return;
      }

      resetDraft();
      openCheckIn();
    } catch (error) {
      Alert.alert(
        'Unable to start check-in',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };
}
