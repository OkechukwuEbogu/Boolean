import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import BackLink from "../components/BackLink";
import WeatherChip from "../components/WeatherChip";
import CategoryChip from "../components/CategoryChip";

import usePlaces from "../hooks/usePlaces";
import useWeather from "../hooks/useWeather";
import usePlaceImage from "../hooks/usePlaceImage";

import { toCurrentWeather } from "../utils/formatters";
import { CATEGORIES, filterPlacesByCategory } from "../utils/placeCategories";
import { colors, spacing, radius, typography } from "../theme";

// Animated airplane loading component.
function PlaneLoader({ message }) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Move the airplane across the flight path and back.
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [animatedValue]);

  const planeStyle = {
    transform: [
      {
        translateX: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 120],
        }),
      },
    ],
  };

  return (
    <View style={styles.planeLoader}>
      <View style={styles.flightPath}>
        <View style={styles.flightLine} />

        <Animated.Text style={[styles.airplane, planeStyle]}>✈️</Animated.Text>
      </View>

      <Text style={styles.planeMessage}>{message}</Text>
    </View>
  );
}

// Reusable card for displaying an attraction.
function PlaceCard({ place, destination, onPress }) {
  const latitude = place.point?.lat;
  const longitude = place.point?.lon;

  // Fetch a photograph near this attraction.
  const { image, loading: imageLoading } = usePlaceImage(
    latitude,
    longitude,
    destination,
    place.name,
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

// Animated wrapper for each attraction card.
function AnimatedPlaceCard({
  place,
  destination,
  onPress,
  index,
  animationKey,
}) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    animatedValue.setValue(0);

    const animation = Animated.timing(animatedValue, {
      toValue: 1,
      duration: 400,
      delay: Math.min(index * 100, 400),
      useNativeDriver: true,
    });

    animation.start();

    return () => animation.stop();
  }, [animatedValue, index, animationKey]);

  const animatedStyle = {
    opacity: animatedValue,
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [18, 0],
        }),
      },
    ],
  };

  return (
    <Animated.View style={animatedStyle}>
      <PlaceCard place={place} destination={destination} onPress={onPress} />
    </Animated.View>
  );
}

export default function PlacesScreen({ navigation, route }) {
  const destination = route.params?.destination ?? "Unknown";

  // Get the selected city returned by the geocoding API.
  const selectedCity = route.params?.selectedCity ?? null;

  const searchDestination = destination === "Unknown" ? "" : destination;

  const [category, setCategory] = useState(route.params?.category ?? "all");

  // Change this value to restart the card animations.
  const [animationKey, setAnimationKey] = useState(0);

  // Replay animations whenever this screen receives focus.
  useFocusEffect(
    useCallback(() => {
      setAnimationKey((previousKey) => previousKey + 1);
    }, []),
  );

  // Fetch the selected city and its nearby attractions.
  const {
    city,
    places,
    cityLoading,
    placesLoading,
    cityError,
    placesError,
    refetchCity,
    refetchPlaces,
  } = usePlaces(searchDestination, selectedCity);

  // Fetch weather using the city's coordinates.
  const {
    weather,
    loading: weatherLoading,
    error: weatherError,
    refetch: refetchWeather,
  } = useWeather(city?.lat, city?.lon);

  const allPlaces = Array.isArray(places) ? places : [];
  const visiblePlaces = filterPlacesByCategory(allPlaces, category);

  return (
    <Screen scroll={false}>
      <Header />

      <BackLink label="Explore" onPress={() => navigation.goBack()} />

      <FlatList
        data={visiblePlaces}
        keyExtractor={(item) => item.xid}
        refreshControl={
          <RefreshControl
            refreshing={placesLoading}
            onRefresh={refetchPlaces}
            tintColor={colors.primary}
          />
        }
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

              {weatherError && (
                <View>
                  <Text style={styles.error}>{weatherError}</Text>

                  <Pressable
                    style={styles.retryButton}
                    onPress={refetchWeather}
                  >
                    <Text style={styles.retryText}>Try Again</Text>
                  </Pressable>
                </View>
              )}

              <WeatherChip weather={toCurrentWeather(weather)} />
            </View>

            <Text style={styles.sectionTitle}>Places to explore</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chips}
              contentContainerStyle={styles.chipsContent}
            >
              {CATEGORIES.map((item) => (
                <CategoryChip
                  key={item.key}
                  label={item.label}
                  selected={item.key === category}
                  onPress={() => setCategory(item.key)}
                />
              ))}
            </ScrollView>

            {/* AIRPLANE LOADING ANIMATION */}
            {(cityLoading || placesLoading) && (
              <PlaneLoader
                message={
                  cityLoading
                    ? "Finding your destination..."
                    : "Finding places to explore..."
                }
              />
            )}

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
        renderItem={({ item: place, index }) => (
          <AnimatedPlaceCard
            place={place}
            destination={destination}
            index={index}
            animationKey={animationKey}
            onPress={() =>
              navigation.navigate("PlaceDetail", {
                xid: place.xid,
                placeName: place.name,
                destination,
              })
            }
          />
        )}
        ListEmptyComponent={
          !cityLoading && !placesLoading && !cityError && !placesError ? (
            <Text style={styles.mutedText}>
              {allPlaces.length > 0
                ? "No places match this category."
                : "No places were found for this destination."}
            </Text>
          ) : null
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Airplane loading animation.
  planeLoader: {
    alignItems: "center",
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
  },
  flightPath: {
    width: 150,
    height: 38,
    justifyContent: "center",
  },
  flightLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    borderBottomWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
  },
  airplane: {
    position: "absolute",
    left: 0,
    fontSize: 26,
  },
  planeMessage: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },

  chips: {
    marginHorizontal: -spacing.screen,
    marginBottom: spacing.md,
    flexGrow: 0,
  },
  chipsContent: {
    paddingHorizontal: spacing.screen,
  },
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
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  placeImage: {
    width: "100%",
    height: 180,
  },
  imagePlaceholder: {
    width: "100%",
    height: 180,
    backgroundColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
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
