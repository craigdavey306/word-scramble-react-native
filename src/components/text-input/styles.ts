import { StyleSheet } from 'react-native';
import { Theme } from '../../theme';

export const createLabelStyles = ({ spacing, typography }: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
    },
    label: {
      paddingRight: spacing.sm,
      ...typography.labelLarge,
    },
  });

export const createStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    rootContainer: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      paddingHorizontal: spacing.sm,
      paddingTop: spacing.sm,
    },
    input: {
      flex: 1,
      minHeight: spacing.xl,
    },
    errorContainer: {
      minHeight: spacing.xl,
      paddingHorizontal: spacing.sm,
    },
  });
