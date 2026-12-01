import axios from 'axios';

const tripMapClient = axios.create({
  baseURL: 'https://api.opentripmap.com/0.1/en/places',
  timeout: 10000,
  params: { apikey: process.env.EXPO_PUBLIC_OPENTRIPMAP_API_KEY },
});

export async function findCity(name) {
  const { data } = await tripMapClient.get('/geoname', { params: { name } });
  return data;
}

export async function getPlacesNear({ lat, lon, radius = 10000, kinds = 'interesting_places', limit = 20 }) {
  const { data } = await tripMapClient.get('/radius', {
    params: { lat, lon, radius, kinds, limit, rate: 2, format: 'json' },
  });
  return data;
}

export async function getPlaceDetails(xid) {
  const { data } = await tripMapClient.get(`/xid/${xid}`);
  return data;
}

export default tripMapClient;
