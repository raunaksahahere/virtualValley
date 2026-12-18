"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Currency } from "@/data/pricing";

const STORAGE_KEY = "vv-currency";
const isCurrency = (value: unknown): value is Currency => value === "INR" || value === "USD";

const CurrencyContext = createContext<{ currency: Currency; chooseCurrency: (currency: Currency) => void }>({
  currency: "INR",
  chooseCurrency: () => {},
});

export const useCurrency = () => useContext(CurrencyContext);

/** Picks rupees or dollars from the visitor's country, unless they have chosen one themselves. */
export default function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [detected, setDetected] = useState<Currency>("INR");
  const [chosen, setChosen] = useState<Currency | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isCurrency(saved)) {
        setChosen(saved);
        return;
      }
    } catch {
      // Storage can be blocked; detection still works
    }
    fetch("/api/region")
      .then((response) => response.json())
      .then((data) => {
        if (isCurrency(data.currency)) setDetected(data.currency);
      })
      .catch(() => {}); // stay on rupees
  }, []);

  const chooseCurrency = (currency: Currency) => {
    setChosen(currency);
    try {
      localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // The choice still applies to this visit
    }
  };

  return <CurrencyContext.Provider value={{ currency: chosen ?? detected, chooseCurrency }}>{children}</CurrencyContext.Provider>;
}
