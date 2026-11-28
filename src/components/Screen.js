import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '../theme';

// Page wrapper: safe area at the top, app background, and side padding.
// Pass scroll={false} for screens that use their own FlatList.
export default function Screen({ children, scroll = true, style }) {
  const Body = scroll ? ScrollView : View;
  const bodyProps = scroll
    ? { contentContainerStyle: [styles.content, style], keyboardShouldPersistTaps: 'handled' }
    : { style: [styles.content, styles.fill, style] };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Body {...bodyProps}>{children}</Body>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.screen, paddingBottom: spacing.xl },
  fill: { flex: 1 },
});
