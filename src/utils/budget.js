export function parseCost(text) {
  const cleaned = String(text ?? '').replace(/[$,\s]/g, '');
  if (!cleaned || !/^(\d+\.?\d*|\.\d+)$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100) / 100;
}

export function formatCost(amount) {
  const hasCents = !Number.isInteger(amount);
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function getStopsTotal(stops) {
  return stops.reduce((sum, stop) => sum + (stop.cost ?? 0), 0);
}

export function getTripTotal(trip) {
  return getStopsTotal(trip.stops);
}
