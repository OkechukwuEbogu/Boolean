import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

import Screen from "../components/Screen";
import Header from "../components/Header";
import BackLink from "../components/BackLink";

import usePlaces from "../hooks/usePlaces";
import usePlaceImage from "../hooks/usePlaceImage";

import { colors, spacing, radius, typography } from "../theme";

export default function PlaceDetailScreen({ navigation, route }) {
  const xid = route.params?.xid;
  const placeName = route.params?.placeName ?? "Unknown place";
  const destination = route.params?.destination ?? "";

  // Fetch details about the selected attraction.
  const { placeDetails, loading, error, selectPlace } = usePlaces("");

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

  const latitude = placeDetails?.point?.lat;
  const longitude = placeDetails?.point?.lon;

  // Search Wikimedia Commons for photographs of this attraction.
  const {
    image,
    loading: imageLoading,
    error: imageError,
  } = usePlaceImage(latitude, longitude, destination);

  // Track whether the returned photograph actually loads.
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  // Reset the image error when a different photograph is found.
  useEffect(() => {
    setImageLoadFailed(false);
  }, [image?.url]);

  return (
    <Screen>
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

      {error && <Text style={styles.error}>{error}</Text>}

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
              <Text style={styles.attributionText}>Photo: {image.artist}</Text>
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

          <Text style={styles.sectionTitle}>About this place</Text>

          <Text style={styles.description}>{description}</Text>

          {latitude != null && longitude != null && (
            <View style={styles.infoCard}>
              <Text style={styles.sectionTitle}>Location</Text>

              <Text style={styles.infoText}>Latitude: {latitude}</Text>

              <Text style={styles.infoText}>Longitude: {longitude}</Text>
            </View>
          )}
        </>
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
