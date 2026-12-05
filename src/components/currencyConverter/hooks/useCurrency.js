import { useMemo, useState } from "react";

export const rates = {
  USD: 1,
  INR: 90,
  EUR: 0.86,
  GBP: 0.75,
  JPY: 155,
  AUD: 1.52,
  CAD: 1.38,
};

export const currencies = Object.keys(rates);

export const useCurrency = () => {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");

  const error = useMemo(() => {
    if (amount?.trim() === "") return "Amount is required";

    const value = Number(amount);

    if (!Number.isFinite(value)) return "Enter a valid number";
    if (value <= 0) return "Amount must be greater than zero";

    return "";
  }, [amount]);

  const convertedAmount = useMemo(() => {
    if (error) return null;

    const value = Number(amount);
    const result = (value / rates[fromCurrency]) * rates[toCurrency];

    return result.toFixed(2);
  }, [amount, fromCurrency, toCurrency, error]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };
  return {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    error,
    convertedAmount,
    handleSwap,
    currencies,
  };
};
