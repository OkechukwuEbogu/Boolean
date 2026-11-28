import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import EmptyState from '../components/EmptyState';
import { colors, spacing, typography } from '../theme';

// Placeholder: the trip list comes in issue #14.
export default function TripsScreen({ navigation }) {
  return (
    <Screen>
      <Header onActionPress={() => navigation.navigate('TripSetup')} />

      <Text style={styles.eyebrow}>Your travel journal</Text>
      <Text style={styles.title}>
        My trips<Text style={styles.dot}>.</Text>
      </Text>
      <Text style={styles.subtitle}>A collection of adventures to come.</Text>

      <PrimaryButton
        title="Plan a new trip"
        icon="add"
        onPress={() => navigation.navigate('TripSetup')}
      />

      <EmptyState
        title="No trips yet"
        message="Plan your first trip and it will show up here."
      />

      <Text
        style={styles.link}
        onPress={() => navigation.navigate('Itinerary', { tripName: 'A weekend in Banff' })}
      >
        Open sample itinerary
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  title: { ...typography.display, color: colors.text },
  dot: { color: colors.primary },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm, marginBottom: spacing.xl },
  link: { ...typography.label, color: colors.primary, textAlign: 'center' },
});
