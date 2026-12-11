import { useState, useEffect } from "react";
import { searchCities } from "../api/tripMapApi";

export default function useCitySearch(query) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const searchTerm = query.trim();

    // Wait until the user enters at least 2 characters.
    if (searchTerm.length < 2) {
      setSuggestions([]);
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;

    // Wait 500 milliseconds after typing stops.
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const results = await searchCities(searchTerm);

        // Ignore results from an outdated search.
        if (!active) return;

        setSuggestions(results);
      } catch (err) {
        if (!active) return;

        console.log("City search error:", err);

        setError("Unable to search cities. Please try again.");
        setSuggestions([]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 500);

    // Cancel the previous search when the query changes.
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  return {
    suggestions,
    loading,
    error,
  };
}
