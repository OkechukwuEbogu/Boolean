import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts, spacing, typography } from "../theme";

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");

  // Popular destinations users can select directly.
  const quickDestinations = ["Banff", "Jasper", "Calgary"];

  // Navigate to the Places screen for the selected destination.
  const openDestination = (destination) => {
    navigation.navigate("Places", { destination });
  };

  return (
    <Screen>
      <Header
        onActionPress={() =>
          navigation
            .getParent()
            ?.navigate("TripsTab", { screen: "TripSetup", initial: false })
        }
      />

      <Text style={styles.eyebrow}>
        A little planning. A lot of possibility.
      </Text>

      <Text style={styles.title}>
        Where to <Text style={styles.accent}>next?</Text>
      </Text>

      <Text style={styles.subtitle}>
        Find your next adventure. Make it your own.
      </Text>

      {/* DESTINATION SEARCH */}
      <SearchBar
        value={search}
        onChangeText={setSearch}
        onLocationPress={() => {}}
      />

      <PrimaryButton
        title="Open Places List"
        style={styles.button}
        onPress={() => {
          if (search.trim()) {
            openDestination(search.trim());
          }
        }}
      />

      {/* QUICK-START DESTINATIONS */}
      <View style={styles.quickSection}>
        <Text style={styles.quickTitle}>Or explore a popular destination</Text>

        <View style={styles.destinationList}>
          {quickDestinations.map((destination) => (
            <Pressable
              key={destination}
              style={styles.destinationButton}
              onPress={() => openDestination(destination)}
            >
              <Text style={styles.destinationText}>{destination}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    ...typography.eyebrow,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },

  title: {
    ...typography.display,
    color: colors.text,
  },

  accent: {
    fontFamily: fonts.headingItalic,
    color: colors.primary,
  },

  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },

  button: {
    marginTop: spacing.xl,
  },

  quickSection: {
    marginTop: spacing.xl,
  },

  quickTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.md,
  },

  destinationList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  destinationButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },

  destinationText: {
    ...typography.body,
    color: colors.primary,
  },
});
