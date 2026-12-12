import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import BottomSheet from './BottomSheet';
import PrimaryButton from './PrimaryButton';
import { Choice, CostField, DayField, DurationField, NoteField, Section, TimeField } from './SheetFields';
import useTrips from '../hooks/useTrips';
import { parseCost } from '../utils/budget';
import { formatTime, getTripDays } from '../utils/dateHelpers';
import { colors, spacing, typography } from '../theme';

const DEFAULT_TIME = '09:00';

function TripField({ trips, selectedId, onSelect }) {
  return (
    <Section title="Trip">
      <View style={styles.choices}>
        {trips.map((item) => (
          <Choice key={item.id} label={item.name} selected={item.id === selectedId} onPress={() => onSelect(item.id)} />
        ))}
      </View>
    </Section>
  );
}

export default function AddToTripSheet({ visible, place, onClose, onViewItinerary, onPlanTrip }) {
  const { trips, getTrip, addPlace } = useTrips();
  const [tripId, setTripId] = useState(null);
  const [day, setDay] = useState(1);
  const [startTime, setStartTime] = useState(DEFAULT_TIME);
  const [duration, setDuration] = useState(60);
  const [pickingTime, setPickingTime] = useState(false);
  const [cost, setCost] = useState('');
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(null);

  useEffect(() => {
    if (!visible) return;
    setAdded(null);
    setPickingTime(false);
    setDay(1);
    setCost('');
    setNote('');
  }, [visible]);

  const trip = getTrip(tripId) ?? trips[trips.length - 1];
  const days = trip ? getTripDays(trip) : [];

  const selectTrip = (id) => {
    setTripId(id);
    setDay(1);
  };

  const handleAdd = () => {
    addPlace(trip.id, {
      placeId: place.xid,
      name: place.name,
      category: place.category,
      day,
      startTime,
      duration,
      cost: parseCost(cost),
      note: note.trim(),
    });
    setAdded({ tripId: trip.id, tripName: trip.name, day, startTime });
  };

  const renderForm = () => (
    <>
      <TripField trips={trips} selectedId={trip.id} onSelect={selectTrip} />
      <DayField days={days} day={day} onChange={setDay} />
      <TimeField value={startTime} open={pickingTime} onToggle={setPickingTime} onChange={setStartTime} />
      <DurationField value={duration} onChange={setDuration} />
      <CostField value={cost} onChange={setCost} />
      <NoteField value={note} onChange={setNote} />

      <PrimaryButton title="Add to itinerary" icon="add" onPress={handleAdd} style={styles.primary} />
    </>
  );

  const renderEmpty = () => (
    <>
      <Text style={styles.message}>You need a trip before you can add places. Create one and come back.</Text>
      <PrimaryButton title="Plan a new trip" icon="add" onPress={onPlanTrip} style={styles.primary} />
    </>
  );

  const renderAdded = () => (
    <>
      <View style={styles.addedIcon}>
        <Ionicons name="checkmark" size={28} color={colors.white} />
      </View>
      <Text style={styles.addedTitle}>Added to your trip</Text>
      <Text style={styles.message}>
        {`${place.name} is on Day ${added.day} of ${added.tripName} at ${formatTime(added.startTime)}.`}
      </Text>
      <PrimaryButton
        title="View itinerary"
        icon="calendar-outline"
        onPress={() => onViewItinerary(added.tripId)}
        style={styles.primary}
      />
      <Pressable style={styles.secondary} onPress={onClose} accessibilityRole="button">
        <Text style={styles.secondaryText}>Keep exploring</Text>
      </Pressable>
    </>
  );

  return (
    <BottomSheet visible={visible} title="Add to trip" subtitle={place.name} onClose={onClose}>
      {added ? renderAdded() : trip ? renderForm() : renderEmpty()}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  primary: { marginTop: spacing.sm },
  message: { ...typography.body, color: colors.textMuted, marginBottom: spacing.lg },
  addedIcon: {
    alignSelf: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.md,
  },
  addedTitle: { ...typography.title, color: colors.text, textAlign: 'center', marginBottom: spacing.sm },
  secondary: { alignItems: 'center', paddingVertical: spacing.lg },
  secondaryText: { ...typography.bodyBold, color: colors.primary },
});
