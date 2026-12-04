import React, { useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../theme';
import { countDays, formatDayMonth, formatWeekdayYear, parseDate, toDateString } from '../utils/dateHelpers';

const isIOS = Platform.OS === 'ios';

function DateHalf({ label, value, active, onPress }) {
  return (
    <Pressable
      style={[styles.half, active && styles.activeHalf]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label} date, ${formatDayMonth(value)}`}
    >
      <View style={styles.labelRow}>
        <Ionicons name="calendar-outline" size={14} color={colors.primary} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.date}>{formatDayMonth(value)}</Text>
      <Text style={styles.weekday}>{formatWeekdayYear(value)}</Text>
    </Pressable>
  );
}

export default function DateRangeField({ startDate, endDate, minimumDate, onStartChange, onEndChange }) {
  const [editing, setEditing] = useState(null);
  const isStart = editing === 'start';
  const days = countDays(startDate, endDate);

  const toggle = (field) => {
    Keyboard.dismiss();
    setEditing((current) => (current === field ? null : field));
  };

  const handleChange = (event, date) => {
    if (!isIOS) setEditing(null);
    (isStart ? onStartChange : onEndChange)(toDateString(date));
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.row}>
          <DateHalf label="Start" value={startDate} active={isStart} onPress={() => toggle('start')} />
          <View style={styles.divider} />
          <DateHalf label="End" value={endDate} active={editing === 'end'} onPress={() => toggle('end')} />
        </View>

        {editing && (
          <View style={isIOS && styles.calendar}>
            <DateTimePicker
              key={editing}
              value={parseDate(isStart ? startDate : endDate)}
              minimumDate={parseDate(isStart ? minimumDate : startDate)}
              mode="date"
              display={isIOS ? 'inline' : 'default'}
              accentColor={colors.primary}
              themeVariant="light"
              onValueChange={handleChange}
              onDismiss={() => setEditing(null)}
            />
            {isIOS && (
              <Pressable style={styles.done} onPress={() => setEditing(null)} hitSlop={8}>
                <Text style={styles.doneText}>Done</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>

      <Text style={styles.summary}>{`${days}-day trip`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.lg },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  row: { flexDirection: 'row' },
  half: { flex: 1, padding: spacing.lg },
  activeHalf: { backgroundColor: colors.primarySoft },
  divider: { width: 1, backgroundColor: colors.border },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.sm },
  label: { ...typography.eyebrow, color: colors.textMuted },
  date: { ...typography.subtitle, color: colors.text },
  weekday: { ...typography.caption, color: colors.textMuted },
  calendar: { borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: spacing.sm },
  done: { alignSelf: 'flex-end', paddingHorizontal: spacing.md, paddingBottom: spacing.md },
  doneText: { ...typography.bodyBold, color: colors.primary },
  summary: { ...typography.caption, color: colors.textMuted, textAlign: 'right', marginTop: spacing.sm },
});
