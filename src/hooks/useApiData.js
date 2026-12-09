import { useState, useCallback, useEffect } from "react";

// Converts technical API errors into messages users can understand.
function getFriendlyErrorMessage(error) {
  // The request took too long to complete.
  if (error.code === "ECONNABORTED") {
    return "The request took too long. Please try again.";
  }

  // The server responded, but returned an unsuccessful status.
  if (error.response) {
    const status = error.response.status;

    if (status === 404) {
      return "The information you requested could not be found.";
    }

    if (status === 429) {
      return "Too many requests. Please wait a moment and try again.";
    }

    if (status >= 500) {
      return "The service is temporarily unavailable. Please try again later.";
    }

    return "Unable to complete your request. Please try again.";
  }

  // A request was made, but no response was received.
  if (error.request) {
    return "Unable to connect. Please check your internet connection.";
  }

  // Something else went wrong.
  return "Something went wrong. Please try again.";
}

export default function useApiData(fetchFunction) {
  // Stores the information returned by the API.
  const [data, setData] = useState(null);

  // Tracks whether an API request is in progress.
  const [loading, setLoading] = useState(false);

  // Stores a friendly error message if the request fails.
  const [error, setError] = useState(null);

  // Performs the API request.
  const fetchData = useCallback(async () => {
    try {
      // The request is starting.
      setLoading(true);

      // Clear any previous error.
      setError(null);

      // Wait for the API request to finish.
      const result = await fetchFunction();

      // Save the returned information.
      setData(result);

      return result;
    } catch (err) {
      // Convert the technical error into a friendly message.
      setError(getFriendlyErrorMessage(err));

      return null;
    } finally {
      // Runs whether the request succeeds or fails.
      setLoading(false);
    }
  }, [fetchFunction]);

  // Automatically fetch data when the hook is first used
  // and whenever fetchData changes.
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Make these values and the refetch function available
  // to components or other custom hooks using this hook.
  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}
