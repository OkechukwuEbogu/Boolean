import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import { colors, spacing, typography } from '../theme';

// Placeholder: live place data comes in issue #11.
export default function PlaceDetailScreen({ navigation, route }) {
  const placeName = route.params?.placeName ?? 'Unknown place';

  return (
    <Screen>
      <Header />
      <BackLink label="Back to places" onPress={() => navigation.goBack()} />

      <Text style={styles.eyebrow}>Nature · Curated pick</Text>
      <Text style={styles.title}>{placeName}</Text>
      <Text style={styles.subtitle}>Place details will appear here.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  title: { ...typography.display, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm },
});
