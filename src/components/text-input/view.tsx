import React, { useMemo, useRef } from 'react';
import {
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  Text,
  TextInputEndEditingEvent,
  TextInputInstance,
  View,
} from 'react-native';
import { Label, LabelProps } from './label';
import { useTheme } from '../../hooks';
import { createStyles } from './styles';

type TextInputProps = Omit<RNTextInputProps, 'style' | 'onSubmitEditing'> &
  Omit<LabelProps, 'testID'> & {
    disabled?: boolean;
    error?: string;
    handleEnterPress: (text: string) => void;
    ref?: React.Ref<TextInputInstance>;
  };

export const TextInput = ({
  disabled,
  error,
  value,
  label,
  handleEnterPress,
  ...props
}: TextInputProps) => {
  const wordRef = useRef<TextInputInstance>(null);
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const handleSubmit = (event: TextInputEndEditingEvent): void => {
    const text = event.nativeEvent.text;
    if (!text.trim()) return;
    handleEnterPress(text);
    wordRef.current?.clear();
  };

  return (
    <View
      style={[
        styles.rootContainer,
        { backgroundColor: theme.colors.card.background },
      ]}
    >
      <View style={styles.inputContainer}>
        <Label label={label} testID={props.testID} />
        <RNTextInput
          accessibilityLabel={label}
          disableFullscreenUI
          editable={!disabled}
          onSubmitEditing={handleSubmit}
          value={value}
          ref={wordRef}
          {...props}
          style={[
            styles.input,
            {
              borderColor: theme.colors.border,
            },
          ]}
        />
      </View>
      <View style={styles.errorContainer}>
        {error ? (
          <Text style={{ color: theme.colors.error }}>{error}</Text>
        ) : null}
      </View>
    </View>
  );
};
