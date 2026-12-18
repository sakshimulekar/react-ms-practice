import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  console.log("product list");
  return (
    <section className="products">
      <h2>Available Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
