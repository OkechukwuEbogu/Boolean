// WMO weather codes used by Open-Meteo
const WEATHER = [
  { codes: [0], label: 'Clear', icon: 'sunny', nightIcon: 'moon' },
  { codes: [1, 2], label: 'Partly cloudy', icon: 'partly-sunny', nightIcon: 'cloudy-night' },
  { codes: [3], label: 'Cloudy', icon: 'cloudy' },
  { codes: [45, 48], label: 'Fog', icon: 'reorder-three' },
  { codes: [51, 53, 55, 56, 57], label: 'Drizzle', icon: 'rainy' },
  { codes: [61, 63, 65, 66, 67, 80, 81, 82], label: 'Rain', icon: 'rainy' },
  { codes: [71, 73, 75, 77, 85, 86], label: 'Snow', icon: 'snow' },
  { codes: [95, 96, 99], label: 'Thunderstorm', icon: 'thunderstorm' },
];

export function describeWeather(code, isDay) {
  const match = WEATHER.find((entry) => entry.codes.includes(code));
  if (!match) return { label: 'Weather', icon: 'thermometer' };
  return { label: match.label, icon: (!isDay && match.nightIcon) || match.icon };
}

export function toCurrentWeather(data) {
  const current = data?.current;
  if (!current) return null;
  return {
    temperature: Math.round(current.temperature_2m),
    ...describeWeather(current.weather_code, current.is_day === 1),
  };
}

export function toDailyForecast(data, date) {
  const daily = data?.daily;
  const index = daily?.time?.indexOf(date) ?? -1;
  if (index === -1) return null;
  return {
    high: Math.round(daily.temperature_2m_max[index]),
    low: Math.round(daily.temperature_2m_min[index]),
    rainChance: daily.precipitation_probability_max?.[index] ?? null,
    ...describeWeather(daily.weather_code[index], true),
  };
}

const HTML_ENTITIES = { '&amp;': '&', '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>' };

export function stripHtml(text) {
  if (!text) return '';
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/&(amp|quot|#39|lt|gt);/g, (entity) => HTML_ENTITIES[entity])
    .trim();
}
