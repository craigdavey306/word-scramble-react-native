import { StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ThemeProvider } from './src/providers';
import { useTheme } from './src/hooks/useTheme';
import { WordScrambleView } from './src/views';
import { WordScrambleProvider } from './src/providers/word-scramble-provider';

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <WordScrambleProvider>
          <AppContent />
        </WordScrambleProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top,
          paddingBottom: safeAreaInsets.bottom,
          paddingLeft: safeAreaInsets.left,
          paddingRight: safeAreaInsets.right,
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <WordScrambleView />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
