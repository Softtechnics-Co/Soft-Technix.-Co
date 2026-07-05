"use client";

import { createContext, useContext, useState } from "react";

// Fixed conversion rate — update periodically or wire to a live FX API if needed.
const PKR_TO_USD = 1 / 280;

const CurrencyContext = createContext({
  currency: "PKR",
  toggleCurrency: () => {},
  formatPrice: (pkr) => `Rs. ${pkr.toLocaleString()}`,
});

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("PKR");

  const toggleCurrency = () => setCurrency((c) => (c === "PKR" ? "USD" : "PKR"));

  const formatPrice = (pkr) => {
    if (currency === "USD") {
      const usd = Math.round(pkr * PKR_TO_USD);
      return `$${usd.toLocaleString()}`;
    }
    return `Rs. ${pkr.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
