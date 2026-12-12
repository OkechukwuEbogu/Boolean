import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';
import { formatDuration, formatTime } from '../utils/dateHelpers';

export default function StopCard({ stop, overlaps = false }) {
  return (
    <View style={styles.card}>
      <View style={styles.time}>
        <Text style={styles.start}>{formatTime(stop.startTime)}</Text>
        <Text style={styles.duration}>{formatDuration(stop.duration)}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {stop.name}
        </Text>
        {!!stop.category && <Text style={styles.category}>{stop.category}</Text>}
        {overlaps && (
          <View style={styles.warning} accessibilityLabel="Overlaps with another stop">
            <Ionicons name="warning" size={14} color={colors.danger} />
            <Text style={styles.warningText}>Overlaps another stop</Text>
          </View>
        )}
      </View>
    </View>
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
  category: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
});
