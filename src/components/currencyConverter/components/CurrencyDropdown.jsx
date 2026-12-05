export const CurrencyDropdown = ({ value, onChange, currencies }) => {
  return (
    <select value={value} onChange={onChange}>
      {currencies.map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>
  );
};
