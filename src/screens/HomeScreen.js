import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PrimaryButton from "../components/PrimaryButton";

import useCitySearch from "../hooks/useCitySearch";

import { colors, fonts, spacing, typography, radius } from "../theme";

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");

  // Get matching city suggestions.
  const { suggestions, loading, error } = useCitySearch(search);

  // Popular destinations users can select directly.
  const quickDestinations = ["Banff", "Jasper", "Calgary"];

  // Navigate to the Places screen.
  const openDestination = (destination, selectedCity = null) => {
    setSearch("");

    navigation.navigate("Places", {
      destination,
      selectedCity,
    });
  };

  return (
    <Screen>
      <Header
        onActionPress={() =>
          navigation.getParent()?.navigate("TripsTab", {
            screen: "TripSetup",
            initial: false,
          })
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

      {/* SEARCH LOADING INDICATOR */}
      {loading && (
        <ActivityIndicator
          style={styles.searchLoading}
          color={colors.primary}
        />
      )}

      {/* SEARCH ERROR */}
      {error && <Text style={styles.error}>{error}</Text>}

      {search.trim().length >= 2 && !loading && !error && suggestions.length === 0 && (
        <Text style={styles.noResults}>No cities match "{search.trim()}".</Text>
      )}

      {/* CITY SUGGESTIONS */}
      {suggestions.length > 0 && (
        <View style={styles.suggestionsContainer}>
          {suggestions.map((item) => (
            <Pressable
              key={item.id}
              style={styles.suggestion}
              onPress={() => openDestination(item.name, item)}
            >
              <View style={styles.suggestionInfo}>
                <Text style={styles.suggestionName}>{item.name}</Text>

                <Text style={styles.suggestionCountry}>
                  {[item.admin1, item.country].filter(Boolean).join(", ")}
                </Text>
              </View>

              <Text style={styles.suggestionArrow}>›</Text>
            </Pressable>
          ))}
        </View>
      )}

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

  searchLoading: {
    marginTop: spacing.md,
  },

  error: {
    ...typography.caption,
    color: colors.danger,
    marginTop: spacing.sm,
  },

  noResults: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },

  suggestionsContainer: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    marginTop: spacing.sm,
    overflow: "hidden",
  },

  suggestion: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  suggestionInfo: {
    flex: 1,
  },

  suggestionName: {
    ...typography.body,
    color: colors.text,
  },

  suggestionCountry: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },

  suggestionArrow: {
    fontSize: 24,
    color: colors.primary,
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
