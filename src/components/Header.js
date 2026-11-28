import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import { colors, fonts, spacing } from '../theme';

// App bar shown at the top of every screen: logo, app name, and an optional "+" action.
export default function Header({ title = 'Trip Planner', onActionPress }) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <MaterialCommunityIcons name="image-filter-hdr" size={22} color={colors.white} />
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.dot}>.</Text>
      </View>

      {onActionPress && (
        <Pressable onPress={onActionPress} hitSlop={12} accessibilityLabel="Add">
          <Ionicons name="add" size={28} color={colors.text} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.xl,
  },
  brand: { flexDirection: 'row', alignItems: 'center' },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  title: { fontFamily: fonts.bold, fontSize: 19, color: colors.text },
  dot: { fontFamily: fonts.bold, fontSize: 22, color: colors.primary, marginLeft: 3 },
});
