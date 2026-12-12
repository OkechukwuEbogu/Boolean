import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

import { formatDayMonth, formatDuration, formatTime, parseTime, toTimeString } from '../utils/dateHelpers';
import { colors, fonts, radius, spacing, typography } from '../theme';

const isIOS = Platform.OS === 'ios';
const DURATIONS = [30, 60, 90, 120, 180, 240];

export function Choice({ label, selected, onPress }) {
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

export function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export function DayField({ days, day, onChange }) {
  return (
    <Section title="Day">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.choices}>
        {days.map((item) => (
          <Choice
            key={item.day}
            label={`Day ${item.day} · ${formatDayMonth(item.date)}`}
            selected={item.day === day}
            onPress={() => onChange(item.day)}
          />
        ))}
      </ScrollView>
    </Section>
  );
}

export function TimeField({ value, open, onToggle, onChange }) {
  const handleChange = (event, date) => {
    if (!isIOS) onToggle(false);
    onChange(toTimeString(date));
  };

  return (
    <Section title="Start time">
      <Pressable style={styles.timeRow} onPress={() => onToggle(!open)} accessibilityRole="button">
        <Ionicons name="time-outline" size={20} color={colors.primary} />
        <Text style={styles.timeText}>{formatTime(value)}</Text>
      </Pressable>
      {open && (
        <View>
          <DateTimePicker
            value={parseTime(value)}
            mode="time"
            display={isIOS ? 'spinner' : 'default'}
            accentColor={colors.primary}
            themeVariant="light"
            minuteInterval={5}
            onValueChange={handleChange}
            onDismiss={() => onToggle(false)}
          />
          {isIOS && (
            <Pressable style={styles.done} onPress={() => onToggle(false)} hitSlop={8}>
              <Text style={styles.doneText}>Done</Text>
            </Pressable>
          )}
        </View>
      )}
    </Section>
  );
}

export function DurationField({ value, onChange }) {
  return (
    <Section title="Duration">
      <View style={styles.choices}>
        {DURATIONS.map((minutes) => (
          <Choice
            key={minutes}
            label={formatDuration(minutes)}
            selected={minutes === value}
            onPress={() => onChange(minutes)}
          />
        ))}
      </View>
    </Section>
  );
}

export function CostField({ value, onChange }) {
  return (
    <Section title="Estimated cost">
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder="$0"
        placeholderTextColor={colors.textLight}
        keyboardType="decimal-pad"
        accessibilityLabel="Estimated cost"
      />
    </Section>
  );
}

export function NoteField({ value, onChange }) {
  return (
    <Section title="Note">
      <TextInput
        style={[styles.input, styles.noteInput]}
        value={value}
        onChangeText={onChange}
        placeholder="Tickets, reservations, things to bring"
        placeholderTextColor={colors.textLight}
        multiline
        maxLength={200}
        accessibilityLabel="Note"
      />
    </Section>
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  noteInput: { minHeight: 80, textAlignVertical: 'top' },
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
});
