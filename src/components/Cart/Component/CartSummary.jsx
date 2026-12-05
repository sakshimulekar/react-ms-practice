function CartSummary({ cart }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const tax = subtotal * 0.18;

  const grandTotal = subtotal + tax;

  const formatPrice = (amount) =>
    `₹${amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>

      <div>
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div>
        <span>Tax (18%)</span>
        <span>{formatPrice(tax)}</span>
      </div>

      <hr />

      <div className="total">
        <strong>Grand Total</strong>
        <strong>{formatPrice(grandTotal)}</strong>
      </div>
    </div>
  );
}

export default CartSummary;
