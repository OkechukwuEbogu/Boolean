import React, { useEffect, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

import PrimaryButton from './PrimaryButton';
import useTrips from '../hooks/useTrips';
import {
  formatDayMonth,
  formatDuration,
  formatTime,
  getTripDays,
  parseTime,
  toTimeString,
} from '../utils/dateHelpers';
import { colors, radius, spacing, typography } from '../theme';

const isIOS = Platform.OS === 'ios';
const DURATIONS = [30, 60, 90, 120, 180, 240];
const DEFAULT_TIME = '09:00';

function Choice({ label, selected, onPress }) {
  return (
    <Pressable
      style={[styles.choice, selected && styles.choiceSelected]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{label}</Text>
    </Pressable>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function AddToTripSheet({ visible, place, onClose, onViewItinerary, onPlanTrip }) {
  const { trips, getTrip, addPlace } = useTrips();
  const [tripId, setTripId] = useState(null);
  const [day, setDay] = useState(1);
  const [startTime, setStartTime] = useState(DEFAULT_TIME);
  const [duration, setDuration] = useState(60);
  const [pickingTime, setPickingTime] = useState(false);
  const [added, setAdded] = useState(null);

  useEffect(() => {
    if (!visible) return;
    setAdded(null);
    setPickingTime(false);
    setDay(1);
  }, [visible]);

  const trip = getTrip(tripId) ?? trips[trips.length - 1];
  const days = trip ? getTripDays(trip) : [];

  const selectTrip = (id) => {
    setTripId(id);
    setDay(1);
  };

  const handleTimeChange = (event, date) => {
    if (!isIOS) setPickingTime(false);
    setStartTime(toTimeString(date));
  };

  const handleAdd = () => {
    addPlace(trip.id, {
      placeId: place.xid,
      name: place.name,
      category: place.category,
      day,
      startTime,
      duration,
    });
    setAdded({ tripId: trip.id, tripName: trip.name, day, startTime });
  };

  const renderForm = () => (
    <>
      <Section title="Trip">
        <View style={styles.choices}>
          {trips.map((item) => (
            <Choice key={item.id} label={item.name} selected={item.id === trip.id} onPress={() => selectTrip(item.id)} />
          ))}
        </View>
      </Section>

      <Section title="Day">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.choices}>
          {days.map((item) => (
            <Choice
              key={item.day}
              label={`Day ${item.day} · ${formatDayMonth(item.date)}`}
              selected={item.day === day}
              onPress={() => setDay(item.day)}
            />
          ))}
        </ScrollView>
      </Section>

      <Section title="Start time">
        <Pressable style={styles.timeRow} onPress={() => setPickingTime((open) => !open)} accessibilityRole="button">
          <Ionicons name="time-outline" size={20} color={colors.primary} />
          <Text style={styles.timeText}>{formatTime(startTime)}</Text>
        </Pressable>
        {pickingTime && (
          <View>
            <DateTimePicker
              value={parseTime(startTime)}
              mode="time"
              display={isIOS ? 'spinner' : 'default'}
              accentColor={colors.primary}
              themeVariant="light"
              minuteInterval={5}
              onValueChange={handleTimeChange}
              onDismiss={() => setPickingTime(false)}
            />
            {isIOS && (
              <Pressable style={styles.done} onPress={() => setPickingTime(false)} hitSlop={8}>
                <Text style={styles.doneText}>Done</Text>
              </Pressable>
            )}
          </View>
        )}
      </Section>

      <Section title="Duration">
        <View style={styles.choices}>
          {DURATIONS.map((minutes) => (
            <Choice
              key={minutes}
              label={formatDuration(minutes)}
              selected={minutes === duration}
              onPress={() => setDuration(minutes)}
            />
          ))}
        </View>
      </Section>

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
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close" />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Add to trip</Text>
            <Text style={styles.placeName} numberOfLines={1}>
              {place.name}
            </Text>
          </View>
          <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel="Close">
            <Ionicons name="close" size={24} color={colors.textMuted} />
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {added ? renderAdded() : trip ? renderForm() : renderEmpty()}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.overlay },
  sheet: {
    maxHeight: '85%',
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xxl,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  header: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.lg },
  headerText: { flex: 1, marginRight: spacing.md },
  title: { ...typography.title, color: colors.text },
  placeName: { ...typography.body, color: colors.textMuted },
  section: { marginBottom: spacing.lg },
  sectionTitle: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  choice: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  choiceSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  choiceText: { ...typography.label, color: colors.text },
  choiceTextSelected: { color: colors.white },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  timeText: { ...typography.bodyBold, color: colors.text },
  done: { alignSelf: 'flex-end', paddingVertical: spacing.sm },
  doneText: { ...typography.bodyBold, color: colors.primary },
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
