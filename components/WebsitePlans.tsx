"use client";

import { motion } from "framer-motion";
import { Check, ChevronDown, Minus } from "lucide-react";
import { useState } from "react";
import ArrowLink from "./ui/ArrowLink";
import WebsitePlanModal from "./WebsitePlanModal";

const PRICING_PLANS = [
  {
    id: "Custom",
    name: "Custom",
    price: "Custom",
    period: "(Tailored scope)",
    label: "Bespoke design & architecture built to your needs",
    features: [
      "No Fixed Price — Tailored to Your Project",
      "100% Bespoke UI/UX Design from Scratch",
      "Tailored Architecture & Unlimited Page Scope",
      "Custom Features & Advanced Integrations",
      "Custom Backend, CMS & Database Setup",
      "Third-Party APIs & Payment Gateways",
      "Performance & Enterprise-Grade SEO",
      "Dedicated 1-on-1 Consultation",
      "Direct Developer & Engineering Support",
      "Complete Source Code Ownership",
    ]
  },
  {
    id: "Monthly",
    name: "Monthly Plan",
    price: "₹2,000",
    period: "setup + ₹500/mo (11 mos)",
    label: "₹2,000 setup fee & ₹500/month for next 11 months",
    isPopular: true,
    features: [
      "Low Upfront ₹2,000 Setup Fee",
      "₹500/Month for the Next 11 Months",
      "Custom Built Experience with Ongoing Support",
      "Free Cloud Hosting & Domain Setup",
      "Mobile Responsive & Lightning-Fast Loading",
      "SSL Certificate & Security Monitoring",
      "Continuous Monthly Maintenance & Updates",
      "WhatsApp & Lead Contact Form Integration",
      "On-Page SEO Optimization",
      "Full Website Code Ownership After 12 Months",
    ]
  },
  {
    id: "OneTime",
    name: "One-Time Plan",
    price: "₹4,000",
    period: "one-time fee",
    label: "Pre-built website with minor changes (not custom)",
    features: [
      "Fixed ₹4,000 One-Time Fee (No Monthly Costs)",
      "High-Converting Pre-Built Website Template",
      "Minor Customizations (Logo, Colors, Content)",
      "Not Custom Coded from Scratch",
      "Fast Delivery (Launch Ready in 3–5 Days)",
      "100% Mobile & Tablet Responsive",
      "Interactive WhatsApp & Contact Forms",
      "Clean Code & Core SEO Setup",
      "Zero Recurring Commitments",
      "Ready-to-Use Online Presence",
    ]
  }
];

const COMPARISON_FEATURES = [
  { name: "Website Structure", custom: "100% Bespoke", monthly: "Custom Built", oneTime: "Pre-Built Template" },
  { name: "Pricing Structure", custom: "Custom Quote", monthly: "₹2,000 + ₹500/mo", oneTime: "₹4,000 One-Time" },
  { name: "Customization Level", custom: "Unlimited Custom", monthly: "High Customization", oneTime: "Minor Changes (Logo, Text, Colors)" },
  { name: "Custom Code from Scratch", custom: true, monthly: true, oneTime: false },
  { name: "Mobile Responsive", custom: true, monthly: true, oneTime: true },
  { name: "SSL & Security", custom: true, monthly: true, oneTime: true },
  { name: "Domain & Hosting", custom: "Included / Custom", monthly: "Included (12 mos)", oneTime: "Setup Support" },
  { name: "Monthly Maintenance", custom: "Tailored Scope", monthly: "Included Monthly", oneTime: "Not Included" },
  { name: "Delivery Time", custom: "2–4 Weeks", monthly: "7–14 Days", oneTime: "3–5 Days" },
  { name: "Full Ownership", custom: "Immediate", monthly: "After 12 Months", oneTime: "Immediate" },
  { name: "Ongoing Support", custom: "Dedicated Manager", monthly: "11 Months Included", oneTime: "Launch Handover" },
];

const WHY_CHOOSE_US = [
  {
    title: "Flexible Pricing Models",
    description: "Choose between custom quote, an affordable monthly plan, or a pre-built one-time fee."
  },
  {
    title: "Fast Turnaround",
    description: "Launch pre-built websites in 3–5 days, or custom websites in 1–3 weeks."
  },
  {
    title: "Hosting & Setup",
    description: "Reliable cloud infrastructure and domain configuration handled for you."
  },
  {
    title: "Security & SSL Included",
    description: "SSL certificate, uptime monitoring, and robust security protocols."
  },
  {
    title: "SEO-Ready Architecture",
    description: "Clean code structure optimized for Google rankings from day one."
  },
  {
    title: "Dedicated Support",
    description: "Direct technical support and guidance throughout your project."
  }
];

const WEBSITE_TIMELINE = [
  "Consultation & Scope",
  "Design & Selection",
  "Development / Setup",
  "Review & Minor Revisions",
  "Domain & Go-Live",
  "Ongoing Support & Care"
];

const MAINTENANCE_TIMELINE = [
  "Website Health Check",
  "Security & Plugin Updates",
  "Speed Optimization",
  "Content & Text Updates",
  "Automated Backups",
  "SEO Monitoring",
  "Monthly Status Report"
];

const FAQS = [
  {
    question: "How does the Monthly Plan work?",
    answer: "You pay an initial ₹2,000 setup fee to begin design and launch, followed by ₹500 per month for the next 11 months. This plan includes cloud hosting, security monitoring, and regular monthly maintenance."
  },
  {
    question: "What is included in the One-Time Plan (₹4,000)?",
    answer: "The One-Time Plan gives you a pre-built website customized with minor changes (your logo, company colors, business content, images, and contact details). It is not custom coded from scratch, making it ideal for businesses wanting an immediate, professional presence with zero monthly fees."
  },
  {
    question: "When should I choose the Custom Plan?",
    answer: "The Custom Plan is ideal when you need a 100% bespoke design created from scratch, complex backend features, tailored third-party integrations, or unique design requirements that pre-built templates cannot cover."
  },
  {
    question: "Do I own the website on the Monthly Plan?",
    answer: "Yes! After 12 months (the ₹2,000 setup fee and 11 monthly payments of ₹500), you receive full ownership of the website files and design."
  },
  {
    question: "How fast do you deliver?",
    answer: "Pre-built websites on the One-Time Plan launch within 3–5 days. Monthly Plan websites typically launch in 7–14 days. Custom projects take 2–4 weeks depending on scope."
  },
];

const PLAN_CTA: Record<string, string> = {
  Custom: "Request Custom Quote",
  Monthly: "Choose Monthly Plan",
  OneTime: "Get Pre-Built Website",
};

function ComparisonValue({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <>{value}</>;
  return value ? (
    <><Check size={18} aria-hidden="true" /><span className="sr-only">Included</span></>
  ) : (
    <><Minus size={18} aria-hidden="true" /><span className="sr-only">Not included</span></>
  );
}

export default function WebsitePlans() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Monthly Plan");

  const handleOpenModal = (plan: string) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <section id="website-plans" className="scroll-mt-16 px-3 md:px-5">
      <div className="paper light-section px-5 py-16 md:px-10 md:py-24 xl:px-14">
        <div className="grid gap-8 xl:grid-cols-2 xl:items-end">
          <h2 className="display-lg">Build once.<br />Grow forever.</h2>
          <div className="max-w-xl">
            <p className="text-base leading-relaxed md:text-lg">
              Choose the right plan for your business: a bespoke custom build, an affordable monthly subscription with ongoing care, or an instant-launch pre-built website.
            </p>
            <ArrowLink href="#compare-plans" className="mt-4">Compare plans</ArrowLink>
          </div>
        </div>

        <div id="pricing-cards" className="mt-14 grid gap-6 xl:grid-cols-3">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col rounded-[20px] border p-6 md:p-8 ${plan.isPopular ? "dark-section border-shell" : "border-shell/70"}`}
            >
              <div className="flex min-h-8 items-center justify-between gap-3">
                <h3 className="text-xl tracking-tight">{plan.name}</h3>
                {plan.isPopular ? <span className="rounded-full bg-lime px-3 py-1 text-sm text-lime-ink">Most popular</span> : null}
              </div>
              <p className="mt-8 text-5xl tracking-tight text-heading md:text-6xl">{plan.price}</p>
              <p className="mt-2 text-base text-muted">{plan.period}</p>
              <p className="mt-4 text-base text-heading">{plan.label}</p>

              <ul className="mb-10 mt-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 border-t border-border py-2.5 text-base leading-snug">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button type="button" onClick={() => handleOpenModal(plan.name)} className={`mt-auto w-full ${plan.isPopular ? "btn-primary" : "btn-secondary"}`}>
                {PLAN_CTA[plan.id]}
              </button>
            </motion.div>
          ))}
        </div>

        <div id="compare-plans" className="mt-24 scroll-mt-28">
          <h3 className="display-md">Compare features</h3>
          <div className="relative mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Plan comparison">
            <table className="w-full min-w-[720px] text-left text-base">
              <thead>
                <tr className="border-b border-shell text-heading">
                  <th scope="col" className="w-1/4 py-4 pr-4 font-normal">Feature</th>
                  {PRICING_PLANS.map((plan) => (
                    <th key={plan.id} scope="col" className="w-1/4 px-4 py-4 font-normal">{plan.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((feature) => (
                  <tr key={feature.name} className="border-b border-border">
                    <th scope="row" className="py-4 pr-4 font-normal text-heading">{feature.name}</th>
                    {[feature.custom, feature.monthly, feature.oneTime].map((value, index) => (
                      <td key={index} className={`px-4 py-4 ${index === 1 ? "bg-white/70 text-heading" : ""}`}>
                        <ComparisonValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-24">
          <h3 className="display-md max-w-2xl">Why choose our monthly website plans?</h3>
          <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <li key={item.title} className="border-t border-shell pt-4">
                <h4 className="text-xl tracking-tight">{item.title}</h4>
                <p className="mt-2 max-w-sm text-base leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 grid gap-14 xl:grid-cols-2 xl:gap-20">
          {[
            { title: "Website creation process", steps: WEBSITE_TIMELINE },
            { title: "Monthly maintenance cycle", steps: MAINTENANCE_TIMELINE },
          ].map((timeline) => (
            <div key={timeline.title}>
              <h3 className="display-md">{timeline.title}</h3>
              <ol className="mt-8 border-b border-border">
                {timeline.steps.map((step, index) => (
                  <li key={step} className="flex gap-6 border-t border-border py-3.5 text-lg text-heading">
                    <span className="w-8 shrink-0 tabular-nums text-accent">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-8 xl:grid-cols-[1fr_1.6fr]">
          <h3 className="display-md">Frequently asked questions</h3>
          <div className="border-b border-shell">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group border-t border-shell">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg text-heading [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown size={20} className="shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 text-base leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div className="light-section mt-3 rounded-[clamp(20px,2.3vw,32px)] bg-lime px-5 py-16 text-lime-ink md:mt-5 md:px-10 md:py-24 xl:px-14">
        <h2 className="display-lg max-w-4xl">Let&apos;s build your business online</h2>
        <div className="mt-10 flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <p className="max-w-xl text-base leading-relaxed md:text-lg">
            Stop worrying about website maintenance, security, and updates. We handle everything so you can focus on growth.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => handleOpenModal("Monthly Plan")} className="btn-primary hover:!border-shell hover:!bg-white">
              Choose Monthly Plan
            </button>
            <button type="button" onClick={() => handleOpenModal("Custom")} className="btn-secondary hover:!border-shell hover:!bg-white">
              Discuss Custom Project
            </button>
          </div>
        </div>
      </div>

      <WebsitePlanModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} selectedPlan={selectedPlan} />
    </section>
  );
}
