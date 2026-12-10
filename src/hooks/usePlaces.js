import { useCallback, useState } from "react";

import useApiData from "./useApiData";

import { findCity, getPlacesNear, getPlaceDetails } from "../api/tripMapApi";

export default function usePlaces(destination) {
  // Stores the ID of the place whose details we want to retrieve.
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);

  // STEP 1: Find the city using its name.
  const fetchCity = useCallback(async () => {
    // Do not make a request if no destination was provided.
    if (!destination?.trim()) {
      return null;
    }

    // Call the findCity function from tripMapApi.js.
    return await findCity(destination.trim());
  }, [destination]);

  // useApiData manages the city request's data, loading and error.
  const {
    data: city,
    loading: cityLoading,
    error: cityError,
    refetch: refetchCity,
  } = useApiData(fetchCity);

  // STEP 2: Find interesting places near the city.
  const fetchPlaces = useCallback(async () => {
    // We need the city's coordinates before searching nearby.
    if (city?.lat == null || city?.lon == null) {
      return null;
    }

    // Send the coordinates to getPlacesNear.
    return await getPlacesNear({
      lat: city.lat,
      lon: city.lon,
    });
  }, [city]);

  // useApiData manages the nearby places request.
  const {
    data: places,
    loading: placesLoading,
    error: placesError,
    refetch: refetchPlaces,
  } = useApiData(fetchPlaces);

  // STEP 3: Retrieve details about a selected place.
  const fetchPlaceDetails = useCallback(async () => {
    // Do not make a request if no place has been selected.
    if (!selectedPlaceId) {
      return null;
    }

    // Call the getPlaceDetails function from tripMapApi.js.
    return await getPlaceDetails(selectedPlaceId);
  }, [selectedPlaceId]);

  // useApiData manages the place details request.
  const {
    data: placeDetails,
    loading: detailsLoading,
    error: detailsError,
    refetch: refetchPlaceDetails,
  } = useApiData(fetchPlaceDetails);

  // Return the information and functions that screens can use.
  return {
    city,
    places,
    placeDetails,

    // Individual loading states.
    cityLoading,
    placesLoading,
    detailsLoading,

    // Individual error messages.
    cityError,
    placesError,
    detailsError,

    // Combined loading and error states.
    loading: cityLoading || placesLoading || detailsLoading,
    error: cityError || placesError || detailsError,

    // Functions for fetching the data again.
    refetchCity,
    refetchPlaces,
    refetchPlaceDetails,

    // Call this function when the user selects a place.
    selectPlace: setSelectedPlaceId,
  };
}
