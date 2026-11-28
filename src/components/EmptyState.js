import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, typography } from '../theme';

// Friendly message for empty lists, e.g. "No trips yet".
export default function EmptyState({ icon = 'map-outline', title, message }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={40} color={colors.textLight} />
      {title && <Text style={styles.title}>{title}</Text>}
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: spacing.xxl, paddingHorizontal: spacing.lg },
  title: { ...typography.subtitle, color: colors.text, marginTop: spacing.md, textAlign: 'center' },
  message: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
