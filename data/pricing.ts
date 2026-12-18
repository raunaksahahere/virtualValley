// The website and the brochure both read from this file.
// After a change, run `npm run brochure` to rebuild both PDFs in public/.

export type Currency = "INR" | "USD";

export type Price = Record<Currency, string>;

// Visitors outside India see dollars. Each dollar is counted as ₹3 less than the
// market rate, so the dollar price covers conversion and payment charges.
const RUPEES_PER_DOLLAR = 92.4; // market rate, 18 December 2026
const CHARGES_PER_DOLLAR = 3;

/** Dollars are rounded to the closest $10, and never below $10. */
function priceOf(rupees: number): Price {
  const dollars = rupees / (RUPEES_PER_DOLLAR - CHARGES_PER_DOLLAR);
  return {
    INR: `₹${rupees.toLocaleString("en-IN")}`,
    USD: `$${Math.max(10, Math.round(dollars / 10) * 10).toLocaleString("en-US")}`,
  };
}

export type WebsitePlan = {
  id: "starter" | "growth" | "scale";
  /** Saved with each enquiry and shown in the admin dashboard */
  name: string;
  title: string;
  price: Price;
  audience: string;
  isPopular?: boolean;
  features: string[];
};

export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    id: "starter",
    name: "Starter Plan",
    title: "Starter",
    price: priceOf(2_499),
    audience: "For local businesses",
    features: [
      "Up to 6 pages",
      "Custom .com domain",
      "City-level SEO",
      "Mobile responsive",
      "Admin panel",
      "WhatsApp-integrated contact",
      "SSL certificate and free hosting",
      "1 maintenance per month",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth Plan",
    title: "Growth",
    price: priceOf(3_999),
    audience: "For growing businesses",
    isPopular: true,
    features: [
      "Up to 10 pages",
      "Everything in Starter",
      "State-level SEO",
      "Premium UI/UX and advanced animations",
      "Booking and contact forms",
      "Basic e-commerce (up to 50 products)",
      "2 maintenance per month",
      "Performance optimization",
      "Priority support",
      "Monthly reporting",
      "Conversion-focused setup",
    ],
  },
  {
    id: "scale",
    name: "Scale Plan",
    title: "Scale",
    price: priceOf(7_499),
    audience: "For established brands",
    features: [
      "Up to 15 pages",
      "National-level SEO",
      "AI chatbot",
      "Full admin dashboard",
      "E-commerce (up to 300 products)",
      "Payment gateway integration",
      "Blog/CMS",
      "Weekly maintenance and monthly SEO reports",
      "Dedicated account manager",
      "Advanced analytics",
      "Custom integrations",
    ],
  },
];

export const CUSTOM_QUOTE = "Custom Quote";

/** One value per plan, in WEBSITE_PLANS order */
export const PLAN_COMPARISON: { name: string; values: [string, string, string] }[] = [
  { name: "Pages", values: ["Up to 6", "Up to 10", "Up to 15"] },
  { name: "SEO reach", values: ["City", "State", "National"] },
  { name: "Online store", values: ["Not included", "Up to 50 products", "Up to 300 products"] },
  { name: "Maintenance", values: ["1 per month", "2 per month", "Weekly"] },
  { name: "Support", values: ["Email", "Priority", "Dedicated account manager"] },
];

export const SERVICE_PRICES: { group: string; items: { name: string; price: Price; unit?: string }[] }[] = [
  {
    group: "Websites and apps",
    items: [
      { name: "Business Website", price: priceOf(10_000) },
      { name: "Portfolio Website", price: priceOf(10_000) },
      { name: "Restaurant Website", price: priceOf(12_000) },
      { name: "Corporate Website", price: priceOf(18_000) },
      { name: "E-commerce Website", price: priceOf(25_000) },
      { name: "Android/iOS App Development", price: priceOf(40_000) },
      { name: "Custom Web Application", price: { INR: CUSTOM_QUOTE, USD: CUSTOM_QUOTE } },
    ],
  },
  {
    group: "Branding and design",
    items: [
      { name: "Logo Design", price: priceOf(1_500) },
      { name: "Brand Identity Package", price: priceOf(5_000) },
      { name: "Brochure Design", price: priceOf(800) },
    ],
  },
  {
    group: "Presence and marketing",
    items: [
      { name: "Google Business Profile Setup", price: priceOf(2_000) },
      { name: "Online Presence Package", price: priceOf(5_000) },
      { name: "Social Media Management", price: priceOf(3_000), unit: "/month" },
      { name: "SEO Services", price: priceOf(5_000), unit: "/month" },
      { name: "Google & Meta Ads Management", price: priceOf(5_000), unit: "/month" },
    ],
  },
];

export const PRICING_PROMISES = [
  "No hidden fees",
  "Flexible payments",
  "Transparent quotes",
  "Value for money",
  "Scalable solutions",
];
