import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';

// Placeholder: the real list, filters and weather chip come in issues #9, #10 and #12.
export default function PlacesScreen({ navigation, route }) {
  const destination = route.params?.destination ?? 'Unknown';

  return (
    <Screen>
      <Header />
      <BackLink label="Explore" onPress={() => navigation.goBack()} />

      <Text style={styles.eyebrow}>Alberta, Canada</Text>
      <Text style={styles.title}>
        Explore {destination}
        <Text style={styles.dot}>.</Text>
      </Text>
      <Text style={styles.subtitle}>Places worth the detour.</Text>

      <PrimaryButton
        title="Open Place Detail"
        onPress={() => navigation.navigate('PlaceDetail', { placeName: 'Moraine Lake' })}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  title: { ...typography.display, color: colors.text },
  dot: { color: colors.primary },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm, marginBottom: spacing.xl },
});
