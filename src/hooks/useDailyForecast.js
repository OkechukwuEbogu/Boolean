import { useCallback } from 'react';

import useApiData from './useApiData';
import { findCity } from '../api/tripMapApi';
import weatherClient, { FORECAST_URL, dailyForecastParams } from '../api/weatherApi';

export default function useDailyForecast(destination) {
  const fetchCity = useCallback(
    () => (destination?.trim() ? findCity(destination.trim()) : null),
    [destination]
  );
  const {
    data: city,
    loading: cityLoading,
    error: cityError,
    refetch: refetchCity,
  } = useApiData(fetchCity);

  const fetchForecast = useCallback(async () => {
    if (city?.lat == null || city?.lon == null) return null;
    const response = await weatherClient.get(FORECAST_URL, {
      params: dailyForecastParams(city.lat, city.lon),
    });
    return response.data;
  }, [city]);
  const {
    data,
    loading,
    error,
    refetch: refetchForecast,
  } = useApiData(fetchForecast);

  const refetch = () => (cityError ? refetchCity() : refetchForecast());

  return { forecast: data, loading: cityLoading || loading, error: cityError || error, refetch };
}
