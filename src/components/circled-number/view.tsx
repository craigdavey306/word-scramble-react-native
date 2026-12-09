import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { createStyles } from './styles';
import { useTheme } from '../../hooks';
import { testIdGenerator } from '../../utils';
import { TypographyConstants } from '../../theme/tokens';

const DEFAULT_SIZE = TypographyConstants.titleMedium.lineHeight;
const DEFAULT_BORDER_WIDTH = 1.5;
const MAX_FONT_SIZE_MULTIPLIER = 1.2;

const testIDBuilder = testIdGenerator('circled-number');

interface CircledNumberProps {
  /** Number displayed inside the circle. */
  value: number;
  /** Stroke thickness of the circular border in density-independent pixels. Default is 1.5. */
  borderWidth?: number;
  /** Base diameter (or minimum width for multi-digit values) in density-independent pixels. */
  size?: number;
  /** Optional sub-identifier combined with `value` in the generated `testID`. */
  testID?: string;
}

export const CircledNumber = ({
  value,
  size = DEFAULT_SIZE,
  borderWidth = DEFAULT_BORDER_WIDTH,
  testID,
}: CircledNumberProps) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const digits = String(Math.abs(Math.trunc(value))).length;
  const fontSize = size * (digits > 2 ? 0.4 : digits === 2 ? 0.48 : 0.55);
  const resolvedTestID = testIDBuilder([testID, String(value)]);
  const paddingHorizontal = digits > 1 ? size * 0.2 : 0;

  return (
    <View
      style={[
        styles.circle,
        {
          minWidth: size,
          height: size,
          paddingHorizontal,
          borderRadius: size / 2,
          borderColor: theme.colors.border,
          borderWidth,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: theme.colors.text,
            fontSize: fontSize,
          },
        ]}
        maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
        testID={resolvedTestID}
      >
        {value}
      </Text>
    </View>
  );
};
