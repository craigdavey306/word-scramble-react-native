import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { createStyles } from './styles';

export const Separator = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return <View style={styles.separator} />;
};
