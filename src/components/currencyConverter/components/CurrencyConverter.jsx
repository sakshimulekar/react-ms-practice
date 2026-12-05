import { currencies, useCurrency, rates } from "../hooks/useCurrency";
import { CurrencyInput } from "./CurrencyInput";
import { CurrencyDropdown } from "./CurrencyDropdown";

export default function CurrencyConverter() {
  const {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    error,
    convertedAmount,
    handleSwap,
  } = useCurrency();
  return (
    <div className="converter">
      <h2>Currency Converter</h2>

      <CurrencyInput amount={amount} setAmount={setAmount} />

      {error && <p className="error">{error}</p>}

      <div className="currency-row">
        <div>
          <label>From</label>
          <CurrencyDropdown
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            currencies={currencies}
          />
        </div>

        <button onClick={handleSwap} aria-label="Swap currencies">
          ⇄
        </button>

        <div>
          <label>To</label>
          <CurrencyDropdown
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            currencies={currencies}
          />
        </div>
      </div>

      <div className="result">
        {convertedAmount !== null ? (
          <>
            <p>Converted Amount</p>
            <h2>
              {convertedAmount} {toCurrency}
            </h2>
            <small>
              1 {fromCurrency} ={" "}
              {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)}{" "}
              {toCurrency}
            </small>
          </>
        ) : (
          <p>Enter a valid amount to convert.</p>
        )}
      </div>
    </div>
  );
}
