import { useCallback } from "react";

import useApiData from "./useApiData";

import weatherClient, {
  FORECAST_URL,
  currentWeatherParams,
} from "../api/weatherApi";

export default function useWeather(lat, lon) {
  // STEP 1: Prepare the weather API request.
  const fetchWeather = useCallback(async () => {
    // Do not request weather if coordinates are missing.
    if (lat == null || lon == null) {
      return null;
    }

    // Prepare the parameters required by Open-Meteo.
    const params = currentWeatherParams(lat, lon);

    // Send a GET request to Open-Meteo.
    const response = await weatherClient.get(FORECAST_URL, {
      params,
    });

    // Return the weather information.
    return response.data;
  }, [lat, lon]);

  // STEP 2: Let useApiData manage the request.
  const { data, loading, error, refetch } = useApiData(fetchWeather);

  // STEP 3: Make the weather information available to other files.
  return {
    weather: data,
    loading,
    error,
    refetch,
  };
}
