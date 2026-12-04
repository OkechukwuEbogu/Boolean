import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import EmptyState from '../components/EmptyState';
import useTrips from '../hooks/useTrips';
import { colors, typography } from '../theme';

export default function ItineraryScreen({ navigation, route }) {
  const { getTrip } = useTrips();
  const tripName = getTrip(route.params?.tripId)?.name ?? 'Trip';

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
