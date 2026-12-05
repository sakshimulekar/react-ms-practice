import { useEffect, useState } from "react";

import { products } from "../data/Product";
import ProductList from "./ProductList";
import CartWrapper from "./CartWrapper";

import "../../Cart/cart.css";
import { useCart } from "../hook/useCart";

function Cart() {
  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <div className="Cart">
      <h1>Shopping Cart</h1>

      <div className="container">
        <ProductList products={products} onAddToCart={addToCart} />

        <CartWrapper
          cart={cart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      </div>
    </div>
  );
}

export default Cart;
