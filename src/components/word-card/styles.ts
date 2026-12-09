import { StyleSheet } from 'react-native';
import { Theme } from '../../theme';

export const createStyles = ({ border, spacing }: Theme) =>
  StyleSheet.create({
    container: {
      borderWidth: border.width.md,
      borderRadius: border.radius.sm,
      padding: spacing.sm,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: spacing.sm,
      paddingVertical: spacing.sm,
    },
  });
