export const CurrencyInput = ({ amount, setAmount }) => {
  return (
    <div>
      <label>Amount</label>
      <input
        type="number"
        min="0"
        step="any"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
    </div>
  );
};
