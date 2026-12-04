import { useState, useEffect, useRef } from "react";

const LIMIT = 10;

export default function InfiniteScrollList() {
  const [items, setItems] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef(null);
  const loadingRef = useRef(false);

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

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Infinite Scroll Products</h2>

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            padding: "16px",
            marginBottom: "12px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <p>{item.id}</p>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}

      {hasMore && <div ref={sentinelRef} style={{ height: "20px" }} />}

      {loading && <p>Loading more products...</p>}

      {!hasMore && <p>You have reached the end!</p>}
    </div>
  );
}
