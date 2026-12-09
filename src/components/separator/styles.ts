import { StyleSheet } from 'react-native';
import { Theme } from '../../theme';

export const createStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    separator: {
      height: spacing.sm,
    },
  });
