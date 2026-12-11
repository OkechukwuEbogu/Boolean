import { useCallback, useState } from "react";

import useApiData from "./useApiData";

import { findCity, getPlacesNear, getPlaceDetails } from "../api/tripMapApi";

export default function usePlaces(destination, selectedCity = null) {
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);

  // STEP 1: Find the city.
  const fetchCity = useCallback(async () => {
    if (!destination?.trim()) {
      return null;
    }

    // If the user selected a suggestion, use its exact coordinates.
    if (selectedCity?.latitude != null && selectedCity?.longitude != null) {
      return {
        name: selectedCity.name,
        country: selectedCity.country,
        lat: selectedCity.latitude,
        lon: selectedCity.longitude,
      };
    }

    // Otherwise, find the city using OpenTripMap.
    return await findCity(destination.trim());
  }, [destination, selectedCity]);

  const {
    data: city,
    loading: cityLoading,
    error: cityError,
    refetch: refetchCity,
  } = useApiData(fetchCity);

  // STEP 2: Find attractions near the city.
  const fetchPlaces = useCallback(async () => {
    if (city?.lat == null || city?.lon == null) {
      return null;
    }

    return await getPlacesNear({
      lat: city.lat,
      lon: city.lon,
    });
  }, [city]);

  const {
    data: places,
    loading: placesLoading,
    error: placesError,
    refetch: refetchPlaces,
  } = useApiData(fetchPlaces);

  // STEP 3: Retrieve details about a selected attraction.
  const fetchPlaceDetails = useCallback(async () => {
    if (!selectedPlaceId) {
      return null;
    }

    return await getPlaceDetails(selectedPlaceId);
  }, [selectedPlaceId]);

  const {
    data: placeDetails,
    loading: detailsLoading,
    error: detailsError,
    refetch: refetchPlaceDetails,
  } = useApiData(fetchPlaceDetails);

  return {
    city,
    places,
    placeDetails,

    cityLoading,
    placesLoading,
    detailsLoading,

    cityError,
    placesError,
    detailsError,

    loading: cityLoading || placesLoading || detailsLoading,
    error: cityError || placesError || detailsError,

    refetchCity,
    refetchPlaces,
    refetchPlaceDetails,

    selectPlace: setSelectedPlaceId,
  };
}
