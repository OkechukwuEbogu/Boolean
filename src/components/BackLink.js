import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts, spacing } from '../theme';

// "← Explore" style link that goes back one screen.
export default function BackLink({ label, onPress }) {
  return (
    <Pressable style={styles.container} onPress={onPress} hitSlop={8}>
      <Ionicons name="arrow-back" size={20} color={colors.text} />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: spacing.xl,
  },
  label: { fontFamily: fonts.medium, fontSize: 15, color: colors.text, marginLeft: spacing.sm },
});
