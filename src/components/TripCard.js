import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { colors, radius, spacing, typography } from "../theme";
import { formatDateRange } from "../utils/dateHelpers";

export default function TripCard({ trip, onPress, onDelete }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={styles.thumbnail}>
        <MaterialCommunityIcons
          name="image-filter-hdr"
          size={32}
          color={colors.primary}
        />
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {trip.name}
        </Text>
        <Text style={styles.destination} numberOfLines={1}>
          {trip.destination}
        </Text>
        <Text style={styles.dates}>
          {formatDateRange(trip.startDate, trip.endDate)}
        </Text>
      </View>

      <Pressable
        onPress={onDelete}
        hitSlop={8}
        style={styles.deleteButton}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${trip.name}`}
      >
        <Ionicons name="trash-outline" size={20} color={colors.textMuted} />
      </Pressable>

      <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  pressed: { opacity: 0.7 },
  thumbnail: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  details: { flex: 1, marginRight: spacing.sm },
  name: { ...typography.subtitle, color: colors.text },
  destination: { ...typography.label, color: colors.textMuted },
  dates: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  deleteButton: {
    padding: spacing.sm,
    marginRight: spacing.xs,
  },
});
