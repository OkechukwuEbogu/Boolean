import React, { useState } from "react";
import { StyleSheet, Text } from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts, spacing, typography } from "../theme";

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");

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
            navigation.navigate("Places", {
              destination: search.trim(),
            });
          }
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    ...typography.eyebrow,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  title: { ...typography.display, color: colors.text },
  accent: { fontFamily: fonts.headingItalic, color: colors.primary },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  button: { marginTop: spacing.xl },
});
