import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KeyboardDoneAccessory } from '@/components/ui/KeyboardDone';
import { colors, spacing } from '@/theme/tokens';

interface Props {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  edges?: ('top' | 'right' | 'bottom' | 'left')[];
}

export function Screen({
  children,
  scroll = true,
  padded = true,
  style,
  contentStyle,
  edges = ['top', 'left', 'right'],
}: Props) {
  const paddedContent = [styles.content, padded && styles.padded, contentStyle];
  const body = scroll ? (
    <ScrollView
      contentContainerStyle={paddedContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
      onScrollBeginDrag={Keyboard.dismiss}>
      <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.dismissArea}>
        {children}
      </Pressable>
    </ScrollView>
  ) : (
    <Pressable
      accessible={false}
      onPress={Keyboard.dismiss}
      style={[paddedContent, { flex: 1 }]}>
      {children}
    </Pressable>
  );

  return (
    <View style={[styles.root, style]}>
      <LinearGradient
        colors={[colors.ivory, colors.ivoryDeep, colors.sand]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safe} edges={edges}>
        <KeyboardAvoidingView
          style={styles.safe}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {body}
        </KeyboardAvoidingView>
      </SafeAreaView>
      <KeyboardDoneAccessory />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.ivory,
  },
  safe: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  padded: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  dismissArea: {
    flexGrow: 1,
  },
});
