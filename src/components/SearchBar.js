import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts, radius, spacing } from '../theme';

// Search input with a search icon on the left and an optional location button on the right.
export default function SearchBar({
  value,
  onChangeText,
  onSubmitEditing,
  onLocationPress,
  placeholder = 'Search a city or destination',
}) {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color={colors.textMuted} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        placeholder={placeholder}
        placeholderTextColor={colors.textLight}
        returnKeyType="search"
        autoCorrect={false}
      />
      {onLocationPress && (
        <Pressable onPress={onLocationPress} hitSlop={8} accessibilityLabel="Use location">
          <Ionicons name="location-outline" size={20} color={colors.primary} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
    marginHorizontal: spacing.md,
  },
});
