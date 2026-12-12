import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';

export default function DayWeather({ forecast, loading, error, onRetry }) {
  let content;
  if (loading) {
    content = <ActivityIndicator size="small" color={colors.primary} />;
  } else if (error) {
    content = (
      <>
        <Text style={styles.message}>Forecast unavailable right now.</Text>
        <Pressable onPress={onRetry} hitSlop={8} accessibilityRole="button">
          <Text style={styles.retry}>Try again</Text>
        </Pressable>
      </>
    );
  } else if (!forecast) {
    content = <Text style={styles.message}>Forecast not available yet.</Text>;
  } else {
    content = (
      <>
        <Ionicons name={forecast.icon} size={22} color={colors.primary} />
        <Text style={styles.temps}>{`${forecast.high}° / ${forecast.low}°C`}</Text>
        <Text style={styles.message}>{forecast.label}</Text>
      </>
    );
  }

  return <View style={styles.row}>{content}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  temps: { ...typography.bodyBold, color: colors.text },
  message: { ...typography.caption, color: colors.textMuted },
  retry: { ...typography.label, color: colors.primary },
});
