import axios from 'axios';

const weatherClient = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 10000,
});

export const FORECAST_URL = '/forecast';

export const currentWeatherParams = (lat, lon) => ({
  latitude: lat,
  longitude: lon,
  current: 'temperature_2m,weather_code,is_day',
  timezone: 'auto',
});

export default weatherClient;

export const dailyForecastParams = (lat, lon) => ({
  latitude: lat,
  longitude: lon,
  daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
  forecast_days: 16,
  timezone: 'auto',
});
