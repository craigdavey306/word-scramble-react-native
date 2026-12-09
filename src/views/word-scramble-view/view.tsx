import React, { useMemo, useRef, useState } from 'react';
import { FlatList, Text, TextInputInstance, View } from 'react-native';
import { testIdGenerator } from '../../utils';
import { FormedWordCard } from '../../components';
import { useTheme, useWordScramble } from '../../hooks';
import { TextInput } from '../../components/text-input';
import { Separator } from '../../components/separator';
import { createStyles } from './styles';

const testIDBuilder = testIdGenerator('word-scramble-view');

export const WordScrambleView = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [error, setError] = useState('');
  const wordRef = useRef<TextInputInstance>(null);

  const {
    randomWord,
    wordList: words,
    updateWordList,
    isDuplicateWord,
    isValidWord,
  } = useWordScramble();

  const handleEnterPress = (word: string): void => {
    if (!word.trim()) return;

    wordRef.current?.clear();

    if (isDuplicateWord(word)) {
      setError(`"${word}" has already been used.`);
      return;
    }

    if (isValidWord(word)) {
      updateWordList(word);
    } else {
      setError(`"${word}" is not a valid word.`);
    }
  };

  const handleOnChangeText = () => {
    if (!error) return;
    setError('');
  };

  return (
    <View style={styles.container} testID={testIDBuilder(['root'])}>
      <View style={styles.content}>
        <Text
          style={[styles.randomWord, { color: theme.colors.text }]}
          testID={testIDBuilder(['random', 'word'])}
        >
          {randomWord}
        </Text>
        <TextInput
          label={'Enter your word'}
          error={error}
          autoCapitalize="none"
          returnKeyType="done"
          autoFocus={true}
          submitBehavior="submit"
          onChangeText={handleOnChangeText}
          handleEnterPress={handleEnterPress}
          ref={wordRef}
        />
        <Separator />
        <FlatList
          data={words}
          keyExtractor={(word, index) => `${word}-${index}`}
          renderItem={({ item }) => <FormedWordCard word={item} />}
          ItemSeparatorComponent={<Separator />}
        />
      </View>
    </View>
  );
};
