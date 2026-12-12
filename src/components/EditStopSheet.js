import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import BottomSheet from './BottomSheet';
import PrimaryButton from './PrimaryButton';
import { CostField, DayField, DurationField, NoteField, TimeField } from './SheetFields';
import useTrips from '../hooks/useTrips';
import { parseCost } from '../utils/budget';
import { getTripDays } from '../utils/dateHelpers';
import { colors, spacing, typography } from '../theme';

export default function EditStopSheet({ visible, trip, stop, onClose, onSaved }) {
  const { schedulePlace, removePlace } = useTrips();
  const [day, setDay] = useState(1);
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState(60);
  const [pickingTime, setPickingTime] = useState(false);
  const [cost, setCost] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!visible || !stop) return;
    setDay(stop.day);
    setStartTime(stop.startTime);
    setDuration(stop.duration);
    setCost(stop.cost == null ? '' : String(stop.cost));
    setNote(stop.note ?? '');
    setPickingTime(false);
  }, [visible, stop]);

  if (!stop) return null;

  const handleSave = () => {
    schedulePlace(trip.id, stop.id, { day, startTime, duration, cost: parseCost(cost), note: note.trim() });
    onSaved(day);
    onClose();
  };

  const handleRemove = () => {
    Alert.alert('Remove stop', `Remove ${stop.name} from your trip?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          removePlace(trip.id, stop.id);
          onClose();
        },
      },
    ]);
  };

  return (
    <BottomSheet visible={visible} title="Edit stop" subtitle={stop.name} onClose={onClose}>
      <DayField days={getTripDays(trip)} day={day} onChange={setDay} />
      <TimeField value={startTime} open={pickingTime} onToggle={setPickingTime} onChange={setStartTime} />
      <DurationField value={duration} onChange={setDuration} />
      <CostField value={cost} onChange={setCost} />
      <NoteField value={note} onChange={setNote} />

      <PrimaryButton title="Save changes" icon="checkmark" onPress={handleSave} style={styles.save} />
      <Pressable style={styles.remove} onPress={handleRemove} accessibilityRole="button">
        <Ionicons name="trash-outline" size={18} color={colors.danger} />
        <Text style={styles.removeText}>Remove from trip</Text>
      </Pressable>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  save: { marginTop: spacing.sm },
  remove: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  removeText: { ...typography.bodyBold, color: colors.danger },
});
