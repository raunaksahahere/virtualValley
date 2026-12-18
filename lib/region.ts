import type { Currency } from "@/data/pricing";

/** Vercel sets x-vercel-ip-country on every request. Without it (local dev) we show rupees. */
export function currencyForRequest(headers: Headers): Currency {
  const country = headers.get("x-vercel-ip-country");
  return !country || country === "IN" ? "INR" : "USD";
}
