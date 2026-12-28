import { useState } from 'react';

import { TextInput, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { MAX_FONT_SIZE_MULTIPLIER, useAppTheme, useThemedStyles } from '@/theme';

import { IconButton } from '../IconButton';
import { Text } from '../Text';

import { makeStyles } from './TextField.styles';

import type { Ref } from 'react';
import type { TextInputInstance, TextInputProps } from 'react-native';

export type TextFieldProps = Omit<
  TextInputProps,
  'style' | 'secureTextEntry' | 'accessibilityLabel' | 'accessibilityHint'
> & {
  label: string;
  /** Standing advice under the field; an error takes its place. */
  hint?: string | undefined;
  error?: string | undefined;
  /** Hides what is typed and adds a button to show it. */
  isPassword?: boolean;
  ref?: Ref<TextInputInstance>;
};

/** A labelled one-line input with a hint or an error under it. */
export function TextField({
  label,
  hint,
  error,
  isPassword = false,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) {
  const { t } = useTranslation();
  const { colors } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const [isFocused, setIsFocused] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const isInvalid = error !== undefined;
  const note = error ?? hint;
  return (
    <View style={styles.root}>
      <Text variant="label" accessibilityElementsHidden importantForAccessibility="no">
        {label}
      </Text>
      <View style={[styles.box, isFocused && styles.boxFocused, isInvalid && styles.boxInvalid]}>
        <TextInput
          {...rest}
          accessibilityLabel={label}
          accessibilityHint={note}
          secureTextEntry={isPassword && !isRevealed}
          placeholderTextColor={colors.textMuted}
          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={styles.input}
        />
        {isPassword && (
          <IconButton
            icon={isRevealed ? 'eye-off-outline' : 'eye-outline'}
            color={colors.textSecondary}
            accessibilityLabel={t(
              isRevealed ? 'common.a11y.hidePassword' : 'common.a11y.showPassword',
            )}
            onPress={() => setIsRevealed((current) => !current)}
          />
        )}
      </View>
      {note !== undefined && (
        <Text
          variant="caption"
          color={isInvalid ? 'error' : 'secondary'}
          accessibilityLiveRegion={isInvalid ? 'polite' : 'none'}
        >
          {note}
        </Text>
      )}
    </View>
  );
}
