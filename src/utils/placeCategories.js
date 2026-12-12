export const CATEGORIES = [
  { key: 'all', label: 'All', kinds: [] },
  { key: 'nature', label: 'Nature', kinds: ['natural'] },
  { key: 'landmarks', label: 'Landmarks', kinds: ['historic', 'architecture', 'monuments_and_memorials'] },
  { key: 'museums', label: 'Museums', kinds: ['museums'] },
  { key: 'culture', label: 'Culture', kinds: ['cultural', 'religion'] },
  { key: 'fun', label: 'Fun', kinds: ['amusements', 'sport', 'foods'] },
];

export function filterPlacesByCategory(places, key) {
  const category = CATEGORIES.find((item) => item.key === key);
  if (!category || category.kinds.length === 0) return places;

  return places.filter((place) => {
    const tags = (place.kinds ?? '').split(',');
    return tags.some((tag) => category.kinds.some((kind) => tag.startsWith(kind)));
  });
}
