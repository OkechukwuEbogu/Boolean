export const RAIN_THRESHOLD = 50;

const OUTDOOR_WORDS = [
  'natural', 'mountain', 'peak', 'park', 'garden', 'beach', 'lake', 'river',
  'waterfall', 'glacier', 'forest', 'trail', 'viewpoint', 'island', 'canyon', 'sport',
];

export function isRainy(forecast) {
  return forecast?.rainChance != null && forecast.rainChance >= RAIN_THRESHOLD;
}

export function isOutdoorStop(stop) {
  const category = (stop.category ?? '').toLowerCase();
  return OUTDOOR_WORDS.some((word) => category.includes(word));
}

export function getOutdoorStopIds(stops) {
  return new Set(stops.filter(isOutdoorStop).map((stop) => stop.id));
}
