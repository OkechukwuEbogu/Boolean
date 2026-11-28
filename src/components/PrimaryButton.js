import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts, radius, spacing } from '../theme';

// Full-width red button, e.g. "+ Plan a new trip".
export default function PrimaryButton({ title, icon, onPress, style }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
      onPress={onPress}
    >
      {icon && <Ionicons name={icon} size={20} color={colors.white} style={styles.icon} />}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    height: 52,
    paddingHorizontal: spacing.lg,
  },
  pressed: { backgroundColor: colors.primaryDark },
  icon: { marginRight: spacing.sm },
  text: { fontFamily: fonts.bold, fontSize: 16, color: colors.white },
});
