import React, { useMemo } from 'react';
import { useTheme } from '../../hooks';
import { Text, View } from 'react-native';
import { createLabelStyles } from './styles';

export interface LabelProps {
  label?: string;
  testID?: string;
}

const Component = ({ label, testID }: LabelProps): React.JSX.Element | null => {
  const theme = useTheme();
  const styles = useMemo(() => createLabelStyles(theme), [theme]);

  if (!label) return null;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.card.background },
      ]}
    >
      <Text
        style={[styles.label, { color: theme.colors.label }]}
        testID={testID ? `${testID}-label` : undefined}
      >
        {label}
      </Text>
    </View>
  );
};

export const Label = React.memo(Component);
