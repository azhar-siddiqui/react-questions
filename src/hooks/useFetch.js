import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // 1. Create a controller to abort requests if dependencies change
    const controller = new AbortController();

    // Reset states when URL changes
    setIsLoading(true);
    setError(null);

    async function startFetch() {
      try {
        const response = await fetch(url, { signal: controller.signal });

        // 2. Fetch doesn't throw errors on 404/500 statuses; you must do it manually
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
        setTotal(result.total);
      } catch (err) {
        // 3. Ignore errors caused by our own deliberate aborts
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        // Don't flip loading off if this run was aborted (e.g. React StrictMode remount)
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    startFetch();

    // 4. Cleanup function cancels the network request if component unmounts or URL shifts
    return () => {
      controller.abort();
    };
  }, [url]); // Hook triggers automatically whenever the URL changes
  return { data, total, isLoading, error };
}
