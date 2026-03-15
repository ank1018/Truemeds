import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { Text, Button } from '../../atoms';
import { navigate } from '../../store/navigation-store/navigation-store.reducers';

export function AccountView() {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        Account
      </Text>
      <Text variant="body" style={styles.body}>
        Profile & settings. (Placeholder)
      </Text>
      <Button
        title="Wishlist"
        onPress={() => dispatch(navigate({ flowState: 'WISHLIST', navType: 'PUSH' }))}
        variant="secondary"
        style={styles.button}
      />
      <Button
        title="Sign in"
        onPress={() => dispatch(navigate({ flowState: 'AUTH', navType: 'PUSH' }))}
        variant="secondary"
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  body: {
    marginBottom: 24,
  },
  button: {
    marginTop: 8,
  },
});
