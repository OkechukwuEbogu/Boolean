import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';
import { formatCost } from '../utils/budget';

export default function TripBudget({ tripTotal, dayTotal }) {
  return (
    <View style={styles.card} accessibilityLabel={`Trip total ${formatCost(tripTotal)}`}>
      <Ionicons name="wallet-outline" size={20} color={colors.primary} />
      <View style={styles.column}>
        <Text style={styles.label}>Trip total</Text>
        <Text style={styles.amount}>{formatCost(tripTotal)}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.label}>This day</Text>
        <Text style={styles.amount}>{formatCost(dayTotal)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginVertical: spacing.md,
  },
  column: { flex: 1 },
  label: { ...typography.caption, color: colors.textMuted },
  amount: { ...typography.bodyBold, color: colors.text },
});
