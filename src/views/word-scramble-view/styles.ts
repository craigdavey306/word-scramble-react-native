import { StyleSheet } from 'react-native';
import { Theme } from '../../theme';

export const createStyles = ({ spacing, border, typography }: Theme) =>
  StyleSheet.create({
    container: {
      padding: spacing.sm,
    },
    content: {
      flexDirection: 'column',
    },
    randomWord: {
      fontWeight: typography.titleLarge.fontWeight,
      fontSize: typography.titleLarge.fontSize,
      paddingBottom: spacing.sm,
    },
    separator: {
      height: spacing.sm,
    },
    text: {
      borderWidth: border.width.md,
      borderRadius: border.radius.sm,
    },
    words: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: spacing.sm,
      paddingVertical: spacing.sm,
    },
  });
