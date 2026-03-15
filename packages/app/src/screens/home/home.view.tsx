import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Button, Text } from '../../atoms';
import { navigate } from '../../store/navigation-store/navigation-store.reducers';
import type { FlowState } from '../../navigation';
import { useAppTheme } from '../../theme';
import { useThemePalette } from '@truemeds/design-system';
import { fetchPostsThunk, testStorageThunk } from './home.actions';
import { useAppDispatch, useAppSelector } from '../../store';

export function HomeView() {
  const dispatch = useAppDispatch();
  const { mode, toggleTheme } = useAppTheme();
  const palette = useThemePalette();
  const { posts, loading, error, storageTestValue } = useAppSelector((s) => s.home);

  useEffect(() => {
    dispatch(fetchPostsThunk());
  }, [dispatch]);

  const goTo = (flowState: FlowState) => {
    dispatch(navigate({ flowState, navType: 'PUSH' }));
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Text variant="title" style={{ ...styles.title, color: palette.title }}>Home</Text>

      {loading && <Text style={{ color: palette.title }}>Loading…</Text>}
      {error != null && <Text style={{ ...styles.error, color: palette.title }}>{error}</Text>}

      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: palette.background }]}>
            <Text style={{ ...styles.postTitle, color: palette.title }}>{item.title}</Text>
            <Text style={{ ...styles.postBody, color: palette.title }}>{item.body}</Text>
          </View>
        )}
      />

      {storageTestValue != null && (
        <Text style={{ ...styles.storageTest, color: palette.title }}>
          Storage test: {storageTestValue}
        </Text>
      )}
      <Button title="Test storage" onPress={() => dispatch(testStorageThunk())} variant="secondary" />
      <Button title="Cart" onPress={() => goTo('CART')} variant="secondary" />
      <Button
        title={mode === 'light' ? 'Dark mode' : 'Light mode'}
        onPress={toggleTheme}
        variant="secondary"
        style={styles.themeButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  list: {
    flex: 1,
    marginBottom: 12,
  },
  card: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  postTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  postBody: {
    fontSize: 12,
    opacity: 0.7,
  },
  themeButton: {
    marginTop: 8,
  },
  storageTest: {
    fontSize: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  error: {
    marginBottom: 8,
    textAlign: 'center',
  },
});
