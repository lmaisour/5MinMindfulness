import { useRouter } from 'expo-router';
import { ReactNode } from 'react';
import { Alert, Keyboard, Pressable, StyleSheet, View } from 'react-native';

import { ProgressDots } from '@/components/ui/ProgressDots';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { type CheckInStep } from '@/constants/checkin';
import { useAppState } from '@/context/AppStateContext';
import { checkInDraftHasProgress } from '@/lib/checkInDraft';
import { checkInStepsFor, shouldAskCheckInName } from '@/lib/checkInFlow';
import { colors, spacing } from '@/theme/tokens';

interface Props {
  step: CheckInStep;
  question: string;
  supporting?: string;
  children: ReactNode;
  footer?: ReactNode;
  closeDisabled?: boolean;
}

export function CheckInShell({
  step,
  question,
  supporting,
  children,
  footer,
  closeDisabled,
}: Props) {
  const router = useRouter();
  const { draft, profile } = useAppState();
  const steps = checkInStepsFor(
    shouldAskCheckInName({
      isGuest: profile.isGuest,
      displayName: profile.displayName,
    }),
  );
  const index = Math.max(steps.indexOf(step), 0);

  const leave = () => {
    Keyboard.dismiss();
    router.replace('/(tabs)');
  };

  const onClose = () => {
    if (closeDisabled) return;
    if (!checkInDraftHasProgress(draft, profile.displayName)) {
      leave();
      return;
    }
    Alert.alert(
      'Leave check-in?',
      'Your answers will stay on this phone. You can continue later.',
      [
        { text: 'Stay', style: 'cancel' },
        { text: 'Leave', onPress: leave },
      ],
    );
  };

  return (
    <Screen scroll contentStyle={styles.content}>
      <View style={styles.topBar}>
        <ProgressDots total={steps.length} current={index} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close check-in"
          accessibilityHint="Leaves this check-in and keeps your answers"
          disabled={closeDisabled}
          onPress={onClose}
          hitSlop={8}
          style={[styles.close, closeDisabled && styles.closeDisabled]}>
          <Text variant="bodyStrong" color={colors.forest}>
            Close
          </Text>
        </Pressable>
      </View>
      <Text variant="caption" color={colors.forestSoft} style={styles.stepLabel}>
        Step {index + 1} of {steps.length}
      </Text>
      <Text variant="title" color={colors.forest} style={styles.question}>
        {question}
      </Text>
      {supporting ? (
        <Text variant="body" color={colors.charcoalMuted} style={styles.supporting}>
          {supporting}
        </Text>
      ) : null}
      <View style={styles.body}>{children}</View>
      {footer}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    minHeight: 44,
  },
  close: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  closeDisabled: {
    opacity: 0.45,
  },
  stepLabel: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  question: {
    marginBottom: spacing.sm,
  },
  supporting: {
    marginBottom: spacing.lg,
  },
  body: {
    flex: 1,
  },
});
