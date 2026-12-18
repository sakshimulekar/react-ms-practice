import { useEffect, useState } from "react";
import useDebounce from "./useDebounce";
import productService from "../service/productService";
import LRUCache from "../util/LRUCache";

const cache = new LRUCache(5);
const useAutocomplete = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(query, 300);
  useEffect(() => {
    const search = debouncedQuery?.trim();

    if (!search) {
      setResult([]);
      setLoading(false);
      setError(null);
      return;
    }
    const cacheResult = cache.get(search);

    if (cacheResult != null) {
      setResult(cacheResult);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    async function fetchData() {
      try {
        const response = await productService(search, controller.signal);
        cache.set(search, response);
        setResult(response);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
          setResult([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchData();
    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  return { query, setQuery, loading, error, result };
};

export default useAutocomplete;
