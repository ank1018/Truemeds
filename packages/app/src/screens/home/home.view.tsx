import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text } from '../../atoms';
import { navigate } from '../../store/navigation-store/navigation-store.reducers';
import type { FlowState } from '../../navigation';
import { useAppTheme } from '../../theme';
import { useThemePalette } from '@truemeds/design-system';
import { testStorageThunk } from './home.actions';
import { useAppDispatch, useAppSelector, useGetPostsQuery, useGetCommentsQuery } from '../../store';

const PRODUCTS_LIMIT = 10;

export function HomeView() {
  const dispatch = useAppDispatch();
  const { mode, toggleTheme } = useAppTheme();
  const palette = useThemePalette();
  const { data: posts = [], isLoading: postsLoading, error: postsError } = useGetPostsQuery();
  const { data: comments = [], isLoading: commentsLoading, error: commentsError } = useGetCommentsQuery();
  const storageTestValue = useAppSelector((s) => s.home.storageTestValue);

  const products = posts.slice(0, PRODUCTS_LIMIT);
  const isLoading = postsLoading || commentsLoading;
  const error = postsError ?? commentsError;

  const goTo = (flowState: FlowState) => {
    dispatch(navigate({ flowState, navType: 'PUSH' }));
  };

  const renderError = () =>
    error != null ? (
      <Text style={{ ...styles.error, color: palette.title }}>
        {typeof error === 'object' && 'error' in error ? String((error as { error: string }).error) : 'Failed to load'}
      </Text>
    ) : null;

  return (
    <ScrollView style={[styles.container, { backgroundColor: palette.background }]}>
      <Text variant="title" style={{ ...styles.title, color: palette.title }}>Home</Text>

      {isLoading && <Text style={{ color: palette.title }}>Loading…</Text>}
      {renderError()}

      <Text variant="title" style={{ ...styles.sectionTitle, color: palette.title }}>Products (10)</Text>
      {products.map((item) => (
        <View key={item.id} style={[styles.card, { backgroundColor: palette.background }]}>
          <Text style={{ ...styles.postTitle, color: palette.title }}>{item.title}</Text>
          <Text style={{ ...styles.postBody, color: palette.title }}>{item.body}</Text>
        </View>
      ))}

      <Text variant="title" style={{ ...styles.sectionTitle, color: palette.title }}>Comments (Post 1)</Text>
      {comments.map((item) => (
        <View key={item.id} style={[styles.card, styles.commentCard, { backgroundColor: palette.background }]}>
          <Text style={{ ...styles.commentName, color: palette.title }}>{item.name}</Text>
          <Text style={{ ...styles.commentEmail, color: palette.title }}>{item.email}</Text>
          <Text style={{ ...styles.postBody, color: palette.title }}>{item.body}</Text>
        </View>
      ))}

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
    </ScrollView>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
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
  commentCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#888',
  },
  commentName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  commentEmail: {
    fontSize: 11,
    opacity: 0.8,
    marginBottom: 4,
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
