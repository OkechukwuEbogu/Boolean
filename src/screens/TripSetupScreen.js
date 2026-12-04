import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import FormField from '../components/FormField';
import DateRangeField from '../components/DateRangeField';
import PrimaryButton from '../components/PrimaryButton';
import useTrips from '../hooks/useTrips';
import { keepEndOnOrAfterStart, toDateString } from '../utils/dateHelpers';
import { colors, spacing, typography } from '../theme';

export default function TripSetupScreen({ navigation }) {
  const { createTrip } = useTrips();
  const today = toDateString(new Date());

  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [error, setError] = useState('');

  const handleStartChange = (date) => {
    setStartDate(date);
    setEndDate((current) => keepEndOnOrAfterStart(date, current));
  };

  const handleCreate = () => {
    if (!name.trim() || !destination.trim()) {
      setError('Add a trip name and a destination.');
      return;
    }
    const tripId = createTrip({
      name: name.trim(),
      destination: destination.trim(),
      startDate,
      endDate,
    });
    navigation.replace('Itinerary', { tripId });
  };

  return (
    <Screen>
      <Header />
      <BackLink label="My trips" onPress={() => navigation.goBack()} />

      <Text style={styles.title}>Plan a new trip.</Text>
      <Text style={styles.subtitle}>Tell us where and when.</Text>

      <FormField
        label="Trip name"
        value={name}
        onChangeText={(text) => {
          setName(text);
          setError('');
        }}
        placeholder="A weekend in Banff"
      />
      <FormField
        label="Destination"
        value={destination}
        onChangeText={(text) => {
          setDestination(text);
          setError('');
        }}
        placeholder="Banff"
        autoCorrect={false}
      />
      <DateRangeField
        startDate={startDate}
        endDate={endDate}
        minimumDate={today}
        onStartChange={handleStartChange}
        onEndChange={setEndDate}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <PrimaryButton title="Create trip" onPress={handleCreate} style={styles.button} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.xs, marginBottom: spacing.xl },
  error: { ...typography.label, color: colors.danger, marginBottom: spacing.md },
  button: { marginTop: spacing.sm },
});
