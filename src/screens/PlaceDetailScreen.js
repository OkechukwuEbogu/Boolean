import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import BackLink from "../components/BackLink";
import PrimaryButton from "../components/PrimaryButton";
import AddToTripSheet from "../components/AddToTripSheet";
import ErrorMessage from "../components/ErrorMessage";

import usePlaces from "../hooks/usePlaces";
import usePlaceImage from "../hooks/usePlaceImage";

import { colors, spacing, radius, typography } from "../theme";

// Build a readable address from the API response.
function getFormattedAddress(address) {
  if (!address) {
    return "Address information is unavailable.";
  }

  const street = [address.house, address.road || address.pedestrian]
    .filter(Boolean)
    .join(" ");

  const parts = [
    street,
    address.suburb,
    address.city || address.town || address.village,
    address.county,
    address.state,
    address.postcode,
    address.country,
  ];

  // Remove missing and duplicate address parts.
  const uniqueParts = [...new Set(parts.filter(Boolean))];

  return uniqueParts.length > 0
    ? uniqueParts.join(", ")
    : "Address information is unavailable.";
}

export default function PlaceDetailScreen({ navigation, route }) {
  const xid = route.params?.xid;
  const placeName = route.params?.placeName ?? "Unknown place";
  const destination = route.params?.destination ?? "";

  // Animation value for the detail screen.
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Replay the animation whenever this screen receives focus.
  useFocusEffect(
    useCallback(() => {
      animatedValue.setValue(0);

      const animation = Animated.timing(animatedValue, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      });

      animation.start();

      return () => animation.stop();
    }, [animatedValue]),
  );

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

  // Fetch details about the selected attraction.
  const { placeDetails, loading, error, selectPlace, refetchPlaceDetails } =
    usePlaces("");

  useEffect(() => {
    if (xid) {
      selectPlace(xid);
    }
  }, [xid, selectPlace]);

  const name = placeDetails?.name || placeName;

  const description =
    placeDetails?.wikipedia_extracts?.text ||
    placeDetails?.info?.descr ||
    "No description is available for this place.";

  const categories = placeDetails?.kinds
    ? placeDetails.kinds
        .split(",")
        .slice(0, 3)
        .map((kind) => kind.replace(/_/g, " "))
        .join(" · ")
    : "Place of interest";

  const category = placeDetails?.kinds
    ? placeDetails.kinds.split(",")[0].replace(/_/g, " ")
    : "place of interest";

  const address = getFormattedAddress(placeDetails?.address);

  const [sheetVisible, setSheetVisible] = useState(false);

  const closeSheet = () => setSheetVisible(false);

  const goToTrips = (screen, params) => {
    closeSheet();
    navigation
      .getParent()
      ?.navigate("TripsTab", { screen, params, initial: false });
  };

  const latitude = placeDetails?.point?.lat;
  const longitude = placeDetails?.point?.lon;

  // Search Wikimedia Commons for photographs of this attraction.
  const {
    image,
    loading: imageLoading,
    error: imageError,
  } = usePlaceImage(latitude, longitude, destination, placeName);

  // Track whether the returned photograph actually loads.
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  // Reset the image error when a different photograph is found.
  useEffect(() => {
    setImageLoadFailed(false);
  }, [image?.url]);

  return (
    <Screen>
      <Animated.View style={animatedStyle}>
        <Header />

        <BackLink label="Back to places" onPress={() => navigation.goBack()} />

        <Text style={styles.eyebrow}>{destination || "Place details"}</Text>

        <Text style={styles.title}>{name}</Text>

        {loading && (
          <View style={styles.statusContainer}>
            <ActivityIndicator color={colors.primary} size="large" />
            <Text style={styles.mutedText}>Loading place details...</Text>
          </View>
        )}

        {error && (
          <ErrorMessage message={error} onRetry={refetchPlaceDetails} />
        )}

        {!loading && !error && placeDetails && (
          <>
            {/* PHOTOGRAPH SECTION */}

            {imageLoading && (
              <View style={styles.imagePlaceholder}>
                <ActivityIndicator color={colors.primary} />
                <Text style={styles.placeholderText}>
                  Finding a photograph...
                </Text>
              </View>
            )}

            {!imageLoading && image?.url && !imageLoadFailed && (
              <Image
                source={{ uri: image.url }}
                style={styles.placeImage}
                resizeMode="cover"
                onError={() => setImageLoadFailed(true)}
              />
            )}

            {!imageLoading && (!image?.url || imageLoadFailed) && (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.placeholderText}>
                  No photograph available for this place.
                </Text>
              </View>
            )}

            {/* PHOTOGRAPH ATTRIBUTION */}

            {!imageLoading && image?.url && !imageLoadFailed && (
              <View style={styles.attribution}>
                <Text style={styles.attributionText}>
                  Photo: {image.artist}
                </Text>
                <Text style={styles.attributionText}>
                  Licence: {image.license}
                </Text>
              </View>
            )}

            {imageError && (
              <Text style={styles.mutedText}>
                We couldn't retrieve a photograph right now.
              </Text>
            )}

            <Text style={styles.category}>{categories}</Text>

            <PrimaryButton
              title="Add to trip"
              icon="add"
              onPress={() => setSheetVisible(true)}
              style={styles.addButton}
            />

            <Text style={styles.sectionTitle}>About this place</Text>

            <Text style={styles.description}>{description}</Text>

            {latitude != null && longitude != null && (
              <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>Address</Text>

                <Text style={styles.infoText}>{address}</Text>
              </View>
            )}
          </>
        )}
      </Animated.View>

      <AddToTripSheet
        visible={sheetVisible}
        place={{ xid, name, category }}
        onClose={closeSheet}
        onViewItinerary={(tripId) => goToTrips("Itinerary", { tripId })}
        onPlanTrip={() => goToTrips("TripSetup")}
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
    marginBottom: spacing.md,
  },
  placeImage: {
    width: "100%",
    height: 230,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
  },
  imagePlaceholder: {
    width: "100%",
    height: 180,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  placeholderText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.sm,
  },
  attribution: {
    marginBottom: spacing.lg,
  },
  attributionText: {
    ...typography.caption,
    color: colors.textLight,
  },
  category: {
    ...typography.caption,
    color: colors.primary,
    textTransform: "capitalize",
    marginBottom: spacing.lg,
  },
  addButton: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textMuted,
    marginBottom: spacing.xl,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  infoText: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  statusContainer: {
    alignItems: "center",
    paddingVertical: spacing.xl,
  },
  mutedText: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
  error: {
    ...typography.body,
    color: colors.danger,
    marginTop: spacing.md,
  },
});
