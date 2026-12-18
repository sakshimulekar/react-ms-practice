const BASE_URL = "https://dummyjson.com/products/search";

const productService = async (query, signal) => {
  const res = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}`, {
    signal,
  });
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  const data = await res.json();
  return data.products;
};

export default productService;
