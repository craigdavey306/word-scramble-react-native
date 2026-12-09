import { StyleSheet } from 'react-native';
import { Theme } from '../../theme';

export const createStyles = ({ typography }: Theme) =>
  StyleSheet.create({
    circle: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      fontWeight: typography.displaySmall.fontWeight,
      textAlign: 'center',
      includeFontPadding: false, // helps vertical centering on Android
    },
  });
