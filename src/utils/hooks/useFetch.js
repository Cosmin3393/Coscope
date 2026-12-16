import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    let ignore = false;

    // Clear previous data when requesting a new URL
    setData(null);
    setError(null);
    setLoading(true);

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Request failed: " + res.status);
        }

        return res.json();
      })
      .then((json) => {
        if (!ignore) {
          setData(json);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
