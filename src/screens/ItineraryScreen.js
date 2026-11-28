import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import EmptyState from '../components/EmptyState';
import { colors, typography } from '../theme';

// Placeholder: day tabs and scheduled stops come in issues #17 and #18.
export default function ItineraryScreen({ navigation, route }) {
  const tripName = route.params?.tripName ?? 'Trip';

  return (
    <Screen>
      <Header />
      <BackLink label="My trips" onPress={() => navigation.goBack()} />

      <Text style={styles.title}>{tripName}.</Text>
      <EmptyState
        icon="calendar-outline"
        title="Nothing planned yet"
        message="Add places from Explore to build your day-by-day plan."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
});
