import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';
import { formatCost } from '../utils/budget';
import { formatDuration, formatTime } from '../utils/dateHelpers';

export default function StopCard({ stop, overlaps = false, rainRisk = false, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Edit ${stop.name}`}
    >
      <View style={styles.time}>
        <Text style={styles.start}>{formatTime(stop.startTime)}</Text>
        <Text style={styles.duration}>{formatDuration(stop.duration)}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {stop.name}
        </Text>
        {!!stop.category && <Text style={styles.category}>{stop.category}</Text>}
        {stop.cost != null && <Text style={styles.cost}>{formatCost(stop.cost)}</Text>}
        {!!stop.note && (
          <Text style={styles.note} numberOfLines={3}>
            {stop.note}
          </Text>
        )}
        {rainRisk && (
          <View style={styles.warning} accessibilityLabel="Outdoor stop, rain likely">
            <Ionicons name="umbrella-outline" size={14} color={colors.danger} />
            <Text style={styles.warningText}>Outdoor · rain likely</Text>
          </View>
        )}
        {overlaps && (
          <View style={styles.warning} accessibilityLabel="Overlaps with another stop">
            <Ionicons name="warning" size={14} color={colors.danger} />
            <Text style={styles.warningText}>Overlaps another stop</Text>
          </View>
        )}
      </View>
      <Ionicons name="create-outline" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  pressed: { opacity: 0.7 },
  time: {
    width: 82,
    paddingRight: spacing.md,
    marginRight: spacing.md,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  start: { ...typography.label, color: colors.primary },
  duration: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  details: { flex: 1 },
  name: { ...typography.bodyBold, color: colors.text },
  warning: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.sm,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  warningText: { ...typography.caption, color: colors.danger },
  cost: { ...typography.label, color: colors.text, marginTop: spacing.xs },
  note: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  category: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
});
