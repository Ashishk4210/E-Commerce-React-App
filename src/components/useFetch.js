import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      setIsPending(true);
      setError(null);
      setData(null);

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error("We couldn't load these products. Please try again.");
        }

        const result = await response.json();
        setData(result);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsPending(false);
        }
      }
    };

    loadData();
    return () => controller.abort();
  }, [url]);

  return { data, isPending, error };
};

export default useFetch;
