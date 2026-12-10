import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import BackLink from "../components/BackLink";

import usePlaces from "../hooks/usePlaces";
import useWeather from "../hooks/useWeather";

import { colors, spacing, radius, typography } from "../theme";

// Convert Open-Meteo weather codes into readable descriptions.
function getWeatherDescription(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55].includes(code)) return "Drizzle";
  if ([61, 63, 65].includes(code)) return "Rain";
  if ([71, 73, 75].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";

  return "Weather information unavailable";
}

export default function PlacesScreen({ navigation, route }) {
  const destination = route.params?.destination ?? "Unknown";

  // Avoid searching for a city if no destination was supplied.
  const searchDestination = destination === "Unknown" ? "" : destination;

  // Fetch the city and nearby places.
  const { city, places, cityLoading, placesLoading, cityError, placesError } =
    usePlaces(searchDestination);

  // Fetch weather using the city's coordinates.
  const {
    weather,
    loading: weatherLoading,
    error: weatherError,
  } = useWeather(city?.lat, city?.lon);

  return (
    <Screen>
      <Header />

      <BackLink label="Explore" onPress={() => navigation.goBack()} />

      <Text style={styles.eyebrow}>{city?.country || "Your destination"}</Text>

      <Text style={styles.title}>
        Explore {city?.name || destination}
        <Text style={styles.dot}>.</Text>
      </Text>

      <Text style={styles.subtitle}>Places worth the detour.</Text>

      {/* WEATHER SECTION */}
      <View style={styles.weatherCard}>
        <Text style={styles.sectionTitle}>Current weather</Text>

        {weatherLoading && <ActivityIndicator color={colors.primary} />}

        {weatherError && <Text style={styles.error}>{weatherError}</Text>}

        {weather?.current && (
          <>
            <Text style={styles.temperature}>
              {Math.round(weather.current.temperature_2m)}°C
            </Text>

            <Text style={styles.weatherDescription}>
              {getWeatherDescription(weather.current.weather_code)}
            </Text>
          </>
        )}

        {!weatherLoading && !weatherError && !weather && (
          <Text style={styles.mutedText}>
            Weather information is not available yet.
          </Text>
        )}
      </View>

      {/* PLACES SECTION */}
      <Text style={styles.sectionTitle}>Places to explore</Text>

      {cityLoading && <ActivityIndicator color={colors.primary} />}

      {cityError && <Text style={styles.error}>{cityError}</Text>}

      {placesLoading && <ActivityIndicator color={colors.primary} />}

      {placesError && <Text style={styles.error}>{placesError}</Text>}

      {Array.isArray(places) &&
        places.map((place, index) => (
          <Pressable
            key={place.xid || `${place.name}-${index}`}
            style={styles.placeCard}
            onPress={() =>
              navigation.navigate("PlaceDetail", {
                xid: place.xid,
                placeName: place.name,
                destination,
              })
            }
          >
            <View style={styles.placeInfo}>
              <Text style={styles.placeName}>
                {place.name || "Unnamed place"}
              </Text>

              <Text style={styles.placeCategory}>
                {place.kinds
                  ? place.kinds.split(",")[0].replace(/_/g, " ")
                  : "Place of interest"}
              </Text>

              {place.dist != null && (
                <Text style={styles.distance}>
                  {(place.dist / 1000).toFixed(1)} km away
                </Text>
              )}
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

      {!placesLoading &&
        !placesError &&
        Array.isArray(places) &&
        places.length === 0 && (
          <Text style={styles.mutedText}>
            No places were found for this destination.
          </Text>
        )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    ...typography.eyebrow,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },

  title: {
    ...typography.display,
    color: colors.text,
  },

  dot: {
    color: colors.primary,
  },

  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },

  weatherCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },

  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.md,
  },

  temperature: {
    fontFamily: "DMSerifDisplay_400Regular",
    fontSize: 38,
    color: colors.text,
    marginTop: spacing.sm,
  },

  weatherDescription: {
    ...typography.body,
    color: colors.textMuted,
  },

  placeCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },

  placeInfo: {
    flex: 1,
  },

  placeName: {
    ...typography.bodyBold,
    color: colors.text,
  },

  placeCategory: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textTransform: "capitalize",
  },

  distance: {
    ...typography.caption,
    color: colors.textLight,
    marginTop: spacing.xs,
  },

  arrow: {
    fontSize: 28,
    color: colors.primary,
    marginLeft: spacing.md,
  },

  error: {
    ...typography.caption,
    color: colors.danger,
    marginBottom: spacing.md,
  },

  mutedText: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
