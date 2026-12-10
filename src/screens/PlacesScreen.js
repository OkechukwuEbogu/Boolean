import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import BackLink from "../components/BackLink";
import WeatherChip from "../components/WeatherChip";

import usePlaces from "../hooks/usePlaces";
import useWeather from "../hooks/useWeather";
import usePlaceImage from "../hooks/usePlaceImage";

import { toCurrentWeather } from "../utils/formatters";
import { colors, spacing, radius, typography } from "../theme";

// Reusable card for displaying an attraction.
function PlaceCard({ place, destination, onPress }) {
  // Get the attraction's coordinates.
  const latitude = place.point?.lat;
  const longitude = place.point?.lon;

  // Fetch a photograph near this attraction.
  const { image, loading: imageLoading } = usePlaceImage(
    latitude,
    longitude,
    destination,
  );

  return (
    <Pressable style={styles.placeCard} onPress={onPress}>
      {/* PLACE IMAGE */}
      {image?.url ? (
        <Image
          source={{ uri: image.url }}
          style={styles.placeImage}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          {imageLoading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text style={styles.mutedText}>Photo unavailable</Text>
          )}
        </View>
      )}

      {/* PLACE INFORMATION */}
      <View style={styles.placeInfo}>
        <Text style={styles.placeName}>{place.name || "Unnamed place"}</Text>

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
  );
}

export default function PlacesScreen({ navigation, route }) {
  const destination = route.params?.destination ?? "Unknown";

  // Avoid searching for a city if no destination was supplied.
  const searchDestination = destination === "Unknown" ? "" : destination;

  // Fetch the city and nearby places.
  const {
    city,
    places,
    cityLoading,
    placesLoading,
    cityError,
    placesError,
    refetchCity,
    refetchPlaces,
  } = usePlaces(searchDestination);

  // Fetch weather using the city's coordinates.
  const {
    weather,
    loading: weatherLoading,
    error: weatherError,
  } = useWeather(city?.lat, city?.lon);

  return (
    <Screen scroll={false}>
      <Header />

      <BackLink label="Explore" onPress={() => navigation.goBack()} />

      <FlatList
        // Supply the places to display.
        data={Array.isArray(places) ? places : []}
        // Give each place a unique key.
        keyExtractor={(item) => item.xid}
        // Enable pull-to-refresh.
        refreshControl={
          <RefreshControl
            refreshing={placesLoading}
            onRefresh={refetchPlaces}
            tintColor={colors.primary}
          />
        }
        // Display the destination and weather above the list.
        ListHeaderComponent={
          <View>
            <Text style={styles.eyebrow}>
              {city?.country || "Your destination"}
            </Text>

            <Text style={styles.title}>
              Explore {city?.name || destination}
              <Text style={styles.dot}>.</Text>
            </Text>

            <Text style={styles.subtitle}>Places worth the detour.</Text>

            <View style={styles.weather}>
              {weatherLoading && <ActivityIndicator color={colors.primary} />}

              {weatherError && <Text style={styles.error}>{weatherError}</Text>}

              <WeatherChip weather={toCurrentWeather(weather)} />
            </View>

            <Text style={styles.sectionTitle}>Places to explore</Text>

            {cityLoading && <ActivityIndicator color={colors.primary} />}

            {cityError && (
              <View>
                <Text style={styles.error}>{cityError}</Text>

                <Pressable
                  style={styles.retryButton}
                  onPress={refetchCity}
                  disabled={cityLoading}
                >
                  <Text style={styles.retryText}>Try Again</Text>
                </Pressable>
              </View>
            )}

            {placesLoading && <ActivityIndicator color={colors.primary} />}

            {placesError && (
              <View>
                <Text style={styles.error}>{placesError}</Text>

                <Pressable
                  style={styles.retryButton}
                  onPress={refetchPlaces}
                  disabled={placesLoading}
                >
                  <Text style={styles.retryText}>Try Again</Text>
                </Pressable>
              </View>
            )}
          </View>
        }
        // Render each attraction.
        renderItem={({ item: place }) => (
          <PlaceCard
            place={place}
            destination={destination}
            onPress={() =>
              navigation.navigate("PlaceDetail", {
                xid: place.xid,
                placeName: place.name,
                destination,
              })
            }
          />
        )}
        // Display a message when no places are available.
        ListEmptyComponent={
          !cityLoading && !placesLoading && !cityError && !placesError ? (
            <Text style={styles.mutedText}>
              No places were found for this destination.
            </Text>
          ) : null
        }
      />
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

  weather: {
    marginBottom: spacing.xl,
  },

  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.md,
  },

  // Place card container.
  placeCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    overflow: "hidden",
  },

  // Attraction photograph.
  placeImage: {
    width: "100%",
    height: 180,
  },

  // Shown while loading or when no photograph is available.
  imagePlaceholder: {
    width: "100%",
    height: 180,
    backgroundColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  // Place information.
  placeInfo: {
    padding: spacing.lg,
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
    position: "absolute",
    right: spacing.lg,
    bottom: spacing.lg,
    fontSize: 24,
    color: colors.primary,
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
  retryButton: {
    backgroundColor: colors.primary,
    padding: spacing.sm,
    borderRadius: radius.md,
    alignSelf: "flex-start",
    marginBottom: spacing.md,
  },

  retryText: {
    color: colors.surface,
    ...typography.caption,
    fontWeight: "bold",
  },
});
