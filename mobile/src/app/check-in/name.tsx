import { Redirect, useRouter } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';

import { CheckInShell } from '@/components/check-in/CheckInShell';
import { FormNav } from '@/components/ui/FormNav';
import { singleLineKeyboardProps } from '@/components/ui/KeyboardDone';
import { Text } from '@/components/ui/Text';
import { useAppState } from '@/context/AppStateContext';
import { shouldAskCheckInName } from '@/lib/checkInFlow';
import { colors, radii, spacing } from '@/theme/tokens';

export default function CheckInNameScreen() {
  const router = useRouter();
  const { draft, updateDraft, profile, setDisplayName } = useAppState();
  const askName = shouldAskCheckInName({
    isGuest: profile.isGuest,
    displayName: profile.displayName,
  });

  if (!askName) {
    return <Redirect href="/check-in/mood" />;
  }

  const continueToMood = () => {
    const name = draft.name?.trim();
    if (!profile.isGuest && name) {
      setDisplayName(name);
    }
    router.push('/check-in/mood');
  };

  return (
    <CheckInShell
      step="name"
      question="What should we call you?"
      supporting={
        profile.isGuest
          ? 'Optional for guests — skip if you’d rather stay anonymous.'
          : 'We’ll save this name and use it on later check-ins. You can change it in Profile.'
      }
      footer={
        <FormNav
          hideBack
          nextLabel={draft.name?.trim() ? 'Continue' : 'Skip for now'}
          onNext={continueToMood}
        />
      }>
      <TextInput
        value={draft.name ?? ''}
        onChangeText={(name) => updateDraft({ name })}
        placeholder="First name"
        placeholderTextColor={colors.charcoalMuted}
        autoCapitalize="words"
        autoCorrect={false}
        style={styles.input}
        accessibilityLabel="First name"
        {...singleLineKeyboardProps}
      />
      <View style={styles.hint}>
        <Text variant="caption" color={colors.charcoalMuted}>
          We’ll only use this to personalize your meditation greeting.
        </Text>
      </View>
    </CheckInShell>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.mistStrong,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontFamily: 'DMSans_400Regular',
    fontSize: 18,
    color: colors.charcoal,
  },
  hint: {
    marginTop: spacing.md,
  },
});
