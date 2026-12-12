function toMinutes(timeString) {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
}

// Returns the ids of stops whose time range overlaps another stop's
export function findOverlappingStops(stops) {
  const ranges = stops.map((stop) => {
    const start = toMinutes(stop.startTime);
    return { id: stop.id, start, end: start + stop.duration };
  });

  const overlapping = new Set();
  ranges.forEach((a, index) => {
    ranges.slice(index + 1).forEach((b) => {
      if (a.start < b.end && b.start < a.end) {
        overlapping.add(a.id);
        overlapping.add(b.id);
      }
    });
  });
  return overlapping;
}
