import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function CartWrapper({ cart, onIncrease, onDecrease, onRemove, onClear }) {
  return (
    <section className="cart">
      <h2>
        Your Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
      </h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty!</h3>
          <p>Add some products to get started.</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))}

          <CartSummary cart={cart} />

          <button className="clear-btn" onClick={onClear}>
            Clear Cart
          </button>
        </>
      )}
    </section>
  );
}

export default CartWrapper;
