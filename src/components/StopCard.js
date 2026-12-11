import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';
import { formatDuration, formatTime } from '../utils/dateHelpers';

export default function StopCard({ stop }) {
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
  category: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
});
