function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div>
        <h4>{item.name}</h4>

        <p>₹{item.price.toLocaleString("en-IN")}</p>
      </div>

      <div className="quantity">
        <button
          onClick={() => onDecrease(item.id)}
          disabled={item.quantity === 1}
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button onClick={() => onIncrease(item.id)}>+</button>
      </div>

      <p>₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>

      <button className="remove-btn" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;
