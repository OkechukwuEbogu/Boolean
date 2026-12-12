const STOPWORDS = new Set(['the', 'of', 'and', 'in', 'at', 'on', 'a', 'de', 'la']);

function toWords(text) {
  return String(text ?? '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !STOPWORDS.has(word));
}

export function pickImageForPlace(images, placeName) {
  const nameWords = toWords(placeName);
  if (!nameWords.length) return null;

  let best = null;
  let bestScore = 0;
  images.forEach((image) => {
    const titleWords = new Set(toWords(image.title));
    const matched = nameWords.filter((word) => titleWords.has(word)).length;
    const score = matched / nameWords.length;
    if (score >= 0.5 && score > bestScore) {
      best = image;
      bestScore = score;
    }
  });
  return best;
}
