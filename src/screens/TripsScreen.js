import React from "react";
import { Alert, FlatList, StyleSheet, Text } from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import PrimaryButton from "../components/PrimaryButton";
import EmptyState from "../components/EmptyState";
import TripCard from "../components/TripCard";
import useTrips from "../hooks/useTrips";
import { colors, spacing, typography } from "../theme";

export default function TripsScreen({ navigation }) {
  const { trips, deleteTrip } = useTrips();

  const openTripSetup = () => navigation.navigate("TripSetup");

  const confirmDelete = (trip) => {
    Alert.alert(
      "Delete trip",
      `Are you sure you want to delete "${trip.name}"? This will also delete its itinerary.`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTrip(trip.id),
        },
      ],
    );
  };

  const listHeader = (
    <>
      <Header onActionPress={openTripSetup} />

      <Text style={styles.eyebrow}>Your travel journal</Text>
      <Text style={styles.title}>
        My trips<Text style={styles.dot}>.</Text>
      </Text>
      <Text style={styles.subtitle}>A collection of adventures to come.</Text>

      <PrimaryButton
        title="Plan a new trip"
        icon="add"
        onPress={openTripSetup}
        style={styles.button}
      />
    </>
  );

  return (
    <Screen scroll={false} style={styles.screen}>
      <FlatList
        data={trips}
        keyExtractor={(trip) => trip.id}
        renderItem={({ item }) => (
          <TripCard
            trip={item}
            onPress={() =>
              navigation.navigate("Itinerary", { tripId: item.id })
            }
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          <EmptyState
            title="No trips yet"
            message="Plan your first trip and it will show up here."
          />
        }
        ListFooterComponent={
          trips.length > 0 && (
            <Text style={styles.note}>
              Trips stay with you during this session and reset when you reload.
            </Text>
          )
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingBottom: 0 },
  list: { paddingBottom: spacing.xl },
  eyebrow: {
    ...typography.eyebrow,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  title: { ...typography.display, color: colors.text },
  dot: { color: colors.primary },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  button: { marginBottom: spacing.xl },
  note: {
    ...typography.caption,
    color: colors.textLight,
    textAlign: "center",
    marginTop: spacing.md,
  },
});
