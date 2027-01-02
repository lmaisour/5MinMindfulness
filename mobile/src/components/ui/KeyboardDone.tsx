import {
  InputAccessoryView,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { Text } from '@/components/ui/Text';
import { colors, spacing } from '@/theme/tokens';

export const KEYBOARD_DONE_ID = 'keyboard-done';

export function dismissKeyboard() {
  Keyboard.dismiss();
}

export const singleLineKeyboardProps = {
  returnKeyType: 'done' as const,
  blurOnSubmit: true,
  onSubmitEditing: dismissKeyboard,
  ...(Platform.OS === 'ios' ? { inputAccessoryViewID: KEYBOARD_DONE_ID } : {}),
};

export const multilineKeyboardProps = {
  blurOnSubmit: false,
  ...(Platform.OS === 'ios' ? { inputAccessoryViewID: KEYBOARD_DONE_ID } : {}),
};

export function KeyboardDoneAccessory() {
  if (Platform.OS !== 'ios') return null;

  return (
    <InputAccessoryView nativeID={KEYBOARD_DONE_ID}>
      <View style={styles.bar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss keyboard"
          onPress={dismissKeyboard}
          hitSlop={8}
          style={styles.done}>
          <Text variant="bodyStrong" color={colors.forest}>
            Done
          </Text>
        </Pressable>
      </View>
    </InputAccessoryView>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.ivoryDeep,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.mistStrong,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignItems: 'flex-end',
  },
  done: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
});
