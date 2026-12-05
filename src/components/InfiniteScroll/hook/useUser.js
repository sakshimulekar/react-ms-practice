import { useEffect, useState, useRef } from "react";

export const useUser = () => {
  const [items, setItems] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef(null);
  const loadingRef = useRef(false);

  const LIMIT = 10;

  // Fetch products
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      loadingRef.current = true;
      setLoading(true);

      try {
        const response = await fetch(
          `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setItems((prev) => [...prev, ...data.products]);

        setHasMore(skip + data.products.length < data.total);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          loadingRef.current = false;
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [skip]);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loadingRef.current && hasMore) {
          setSkip((prev) => prev + LIMIT);
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0,
      },
    );

    const element = sentinelRef.current;

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [hasMore]);

  return { items, sentinelRef, loading, hasMore };
};
