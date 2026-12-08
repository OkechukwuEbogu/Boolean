import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';

export default function WeatherChip({ weather }) {
  if (!weather) return null;

  return (
    <View
      style={styles.chip}
      accessible
      accessibilityLabel={`${weather.temperature} degrees Celsius, ${weather.label}`}
    >
      <Ionicons name={weather.icon} size={18} color={colors.primary} />
      <Text style={styles.temperature}>{`${weather.temperature}°C`}</Text>
      <Text style={styles.label}>{weather.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  temperature: { ...typography.bodyBold, color: colors.text },
  label: { ...typography.caption, color: colors.textMuted },
});
