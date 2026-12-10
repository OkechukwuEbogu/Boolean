import { useCallback } from "react";

import useApiData from "./useApiData";

import { getNearbyImages } from "../api/imageApi";
import { findCity } from "../api/tripMapApi";

export default function usePlaceImage(lat, lon, destination) {
  // Search for an image using the attraction's coordinates.
  const fetchPlaceImage = useCallback(async () => {
    // We need coordinates before searching for nearby images.
    if (lat == null || lon == null) {
      return null;
    }

    let lastError = null;

    // Search level 1: Look within 1 km of the attraction.
    try {
      const nearbyImages = await getNearbyImages({
        lat,
        lon,
        radius: 1000,
      });

      if (nearbyImages.length > 0) {
        return nearbyImages[0];
      }
    } catch (err) {
      lastError = err;
    }

    // Search level 2: Expand the search to 10 km.
    try {
      const widerImages = await getNearbyImages({
        lat,
        lon,
        radius: 10000,
      });

      if (widerImages.length > 0) {
        return widerImages[0];
      }
    } catch (err) {
      lastError = err;
    }

    // Search level 3: Search around the destination city.
    if (destination?.trim()) {
      try {
        // Find the destination's geographical coordinates.
        const city = await findCity(destination.trim());

        if (city?.lat != null && city?.lon != null) {
          const cityImages = await getNearbyImages({
            lat: city.lat,
            lon: city.lon,
            radius: 10000,
          });

          if (cityImages.length > 0) {
            return cityImages[0];
          }
        }
      } catch (err) {
        lastError = err;
      }
    }

    // If all searches failed because of API errors, report the error.
    if (lastError) {
      throw lastError;
    }

    // No photographs were found in any of the searches.
    return null;
  }, [lat, lon, destination]);

  // Reuse our existing hook for loading, error and data states.
  const { data, loading, error, refetch } = useApiData(fetchPlaceImage);

  return {
    image: data,
    loading,
    error,
    refetch,
  };
}
