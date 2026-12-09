import React, { useMemo } from 'react';

import { testIdGenerator } from '../../utils';
import { Text, View } from 'react-native';
import { createStyles } from './styles';
import { CircledNumber } from '../circled-number';
import { useTheme } from '../../hooks';

const testIDBuilder = testIdGenerator('formed-word-card');

interface FormedWordCardProps {
  word: string;
}

export const WordCard = ({ word }: FormedWordCardProps) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const resolvedTestID = testIDBuilder([word]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card.background,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.card}>
        <CircledNumber value={word.length} testID={word} />
        <Text style={{ color: theme.colors.text }} testID={resolvedTestID}>
          {word}
        </Text>
      </View>
    </View>
  );
};
