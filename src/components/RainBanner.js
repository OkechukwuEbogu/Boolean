import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';

export default function RainBanner({ rainChance, outdoorCount, onFindIndoor }) {
  const detail =
    outdoorCount > 0
      ? `${outdoorCount} outdoor ${outdoorCount === 1 ? 'stop' : 'stops'} may get wet. Consider an indoor place instead.`
      : 'Consider planning an indoor activity for this day.';

  return (
    <View style={styles.banner}>
      <Ionicons name="umbrella-outline" size={22} color={colors.primary} />
      <View style={styles.text}>
        <Text style={styles.title}>{`Rain likely (${rainChance}% chance)`}</Text>
        <Text style={styles.detail}>{detail}</Text>
        <Pressable onPress={onFindIndoor} hitSlop={8} accessibilityRole="button">
          <Text style={styles.action}>Find indoor places</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  text: { flex: 1 },
  title: { ...typography.bodyBold, color: colors.text },
  detail: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  action: { ...typography.label, color: colors.primary, marginTop: spacing.sm },
});
