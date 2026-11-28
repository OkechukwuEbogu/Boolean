import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';

// Placeholder: the form with date pickers comes in issue #15.
export default function TripSetupScreen({ navigation }) {
  return (
    <Screen>
      <Header />
      <BackLink label="My trips" onPress={() => navigation.goBack()} />

      <Text style={styles.title}>Plan a new trip.</Text>
      <Text style={styles.subtitle}>Tell us where and when.</Text>

      <PrimaryButton
        title="Create trip"
        onPress={() => navigation.replace('Itinerary', { tripName: 'New trip' })}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.xs, marginBottom: spacing.xl },
});
