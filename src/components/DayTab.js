import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts, radius, spacing } from '../theme';

export default function DayTab({ day, date, selected, onPress }) {
  return (
    <Pressable
      style={[styles.tab, selected && styles.selected]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
    >
      <Text style={[styles.day, selected && styles.selectedText]}>Day {day}</Text>
      <Text style={[styles.date, selected && styles.selectedText]}>{date}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tab: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginRight: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  day: { fontFamily: fonts.bold, fontSize: 15, color: colors.text },
  date: { fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted },
  selectedText: { color: colors.white },
});
