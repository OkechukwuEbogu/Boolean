import axios from "axios";

// OpenTripMap API for attractions and place details.
const tripMapClient = axios.create({
  baseURL: "https://api.opentripmap.com/0.1/en/places",
  timeout: 10000,
  params: {
    apikey: process.env.EXPO_PUBLIC_OPENTRIPMAP_API_KEY,
  },
});

// Open-Meteo API for searching cities.
const geocodingClient = axios.create({
  baseURL: "https://geocoding-api.open-meteo.com/v1",
  timeout: 10000,
});

// Find a city using OpenTripMap.
export async function findCity(name) {
  const { data } = await tripMapClient.get("/geoname", {
    params: { name },
  });

  return data;
}

// Search for multiple matching cities.
export async function searchCities(name) {
  const { data } = await geocodingClient.get("/search", {
    params: {
      name,
      count: 5,
      language: "en",
      format: "json",
    },
  });

  return data.results || [];
}

// Find attractions near a city.
export async function getPlacesNear({
  lat,
  lon,
  radius = 10000,
  kinds = "interesting_places",
  limit = 20,
}) {
  const { data } = await tripMapClient.get("/radius", {
    params: {
      lat,
      lon,
      radius,
      kinds,
      limit,
      rate: 2,
      format: "json",
    },
  });

  return data;
}

// Retrieve details about a selected attraction.
export async function getPlaceDetails(xid) {
  const { data } = await tripMapClient.get(`/xid/${xid}`);

  return data;
}

export default tripMapClient;
