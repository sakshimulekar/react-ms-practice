import { useState, useEffect, useRef } from "react";
import { useUser } from "../hook/useUser";
import { ProductList } from "./ProductList";

const LIMIT = 10;

export default function InfiniteScrollList() {
  const { items, hasMore, loading, sentinelRef } = useUser();
  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Infinite Scroll Products</h2>

      <ProductList items={items} />

      {hasMore && <div ref={sentinelRef} style={{ height: "20px" }} />}

      {loading && <p>Loading more products...</p>}

      {!hasMore && <p>You have reached the end!</p>}
    </div>
  );
}
