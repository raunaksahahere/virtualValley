"use client";

import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { CUSTOM_QUOTE, PLAN_COMPARISON, PRICING_PROMISES, SERVICE_PRICES, WEBSITE_PLANS } from "@/data/pricing";
import { useCurrency } from "./CurrencyProvider";
import ArrowLink from "./ui/ArrowLink";
import WebsitePlanModal from "./WebsitePlanModal";

const PROJECT_STEPS = [
  "Discovery call",
  "Planning and strategy",
  "Design and prototyping",
  "Development and build",
  "Testing and quality assurance",
  "Launch and deployment",
  "Support and optimization",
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
    question: "Which website plan is right for me?",
    answer: "Starter suits local businesses that need up to 6 pages and city-level SEO. Growth suits growing businesses that need up to 10 pages, booking forms or a small online store. Scale suits established brands that need up to 15 pages, a larger store with a payment gateway, and a dedicated account manager."
  },
  {
    question: "Can I move to a bigger plan later?",
    answer: "Yes. Start with what your business needs today and upgrade as you grow."
  },
  {
    question: "Are the service prices final?",
    answer: "They are starting prices. Final pricing depends on project scope, features, integrations and business requirements. You receive a detailed, no-obligation quote."
  },
  {
    question: "How much maintenance is included?",
    answer: "Starter includes one maintenance per month and Growth includes two. Scale includes weekly maintenance along with monthly SEO reports."
  },
  {
    question: "What if my project does not fit a plan?",
    answer: "Ask for a custom quote. Custom web applications are always quoted individually, and every other service has its starting price listed above."
  },
];

export default function WebsitePlans() {
  const { currency, chooseCurrency } = useCurrency();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Growth Plan");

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
              Website subscription plans for every stage. Start with what your business needs today, and upgrade as you grow.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8">
              <ArrowLink href="#service-pricing">See all service prices</ArrowLink>
              <ArrowLink href={currency === "USD" ? "/Brochure-USD.pdf" : "/Brochure.pdf?currency=INR"} download>Download brochure</ArrowLink>
            </div>
          </div>
        </div>

        <div role="group" aria-label="Currency" className="mt-12 flex gap-1">
          {([["INR", "₹ INR"], ["USD", "$ USD"]] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={currency === value}
              onClick={() => chooseCurrency(value)}
              className={`h-11 rounded-full border border-shell px-5 text-base ${currency === value ? "bg-shell text-white" : "text-heading hover:bg-lime"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div id="pricing-cards" className="mt-6 grid gap-6 xl:grid-cols-3">
          {WEBSITE_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col rounded-[20px] border p-6 md:p-8 ${plan.isPopular ? "dark-section border-shell" : "border-shell/70"}`}
            >
              <div className="flex min-h-8 items-center justify-between gap-3">
                <h3 className="text-2xl tracking-tight">{plan.title}</h3>
                {plan.isPopular ? <span className="rounded-full bg-lime px-3 py-1 text-sm text-lime-ink">Most popular</span> : null}
              </div>
              <p className="mt-1 text-base text-muted">{plan.audience}</p>
              <p className="mt-8 flex flex-wrap items-baseline gap-x-2 text-heading">
                <span className="text-5xl tabular-nums tracking-tight 2xl:text-6xl">{plan.price[currency]}</span>
                <span className="text-base text-muted">/month</span>
              </p>

              <ul className="mb-10 mt-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 border-t border-border py-2.5 text-base leading-snug">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button type="button" onClick={() => handleOpenModal(plan.name)} className={`mt-auto w-full ${plan.isPopular ? "btn-primary" : "btn-secondary"}`}>
                Choose {plan.title}
              </button>
            </motion.div>
          ))}
        </div>

        <div id="compare-plans" className="mt-24 scroll-mt-28">
          <h3 className="display-md">Compare plans</h3>
          <div className="relative mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Plan comparison">
            <table className="w-full min-w-[640px] text-left text-base">
              <thead>
                <tr className="border-b border-shell text-heading">
                  <th scope="col" className="w-1/4 py-4 pr-4 font-normal"><span className="sr-only">Feature</span></th>
                  {WEBSITE_PLANS.map((plan) => (
                    <th key={plan.id} scope="col" className="w-1/4 px-4 py-4 font-normal">{plan.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.name} className="border-b border-border">
                    <th scope="row" className="py-4 pr-4 font-normal text-heading">{row.name}</th>
                    {row.values.map((value, index) => (
                      <td key={WEBSITE_PLANS[index].id} className={`px-4 py-4 ${WEBSITE_PLANS[index].isPopular ? "bg-white/70 text-heading" : ""}`}>
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div id="service-pricing" className="mt-24 scroll-mt-28">
          <div className="grid gap-6 xl:grid-cols-2 xl:items-end">
            <h3 className="display-lg">Service pricing</h3>
            <p className="max-w-xl text-base leading-relaxed md:text-lg">
              All prices are starting prices. Final pricing depends on project scope, features, integrations and business requirements.
            </p>
          </div>

          <div className="mt-12 border-b border-shell">
            {SERVICE_PRICES.map((group) => (
              <div key={group.group} className="grid gap-x-8 gap-y-3 border-t border-shell py-6 xl:grid-cols-[1fr_2fr]">
                <h4 className="text-2xl tracking-tight">{group.group}</h4>
                <dl>
                  {group.items.map((item) => (
                    <div key={item.name} className="flex items-baseline justify-between gap-6 border-b border-border py-3 text-base last:border-b-0 last:pb-0 md:text-lg xl:first:pt-0.5">
                      <dt>{item.name}</dt>
                      <dd className="shrink-0 text-right tabular-nums text-heading">
                        {item.price[currency]}
                        {item.unit ? <span className="text-base text-muted">{item.unit}</span> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
            <ul className="flex flex-wrap gap-2 text-base text-heading">
              {PRICING_PROMISES.map((promise) => (
                <li key={promise} className="rounded-full border border-shell px-4 py-2">{promise}</li>
              ))}
            </ul>
            <button type="button" onClick={() => handleOpenModal(CUSTOM_QUOTE)} className="btn-primary shrink-0 self-start xl:self-auto">
              Request a quote
            </button>
          </div>
        </div>

        <div className="mt-24 grid gap-14 xl:grid-cols-2 xl:gap-20">
          {[
            { title: "How your project runs", steps: PROJECT_STEPS },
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
            <button type="button" onClick={() => handleOpenModal("Growth Plan")} className="btn-primary hover:!border-shell hover:!bg-white">
              Choose Growth
            </button>
            <button type="button" onClick={() => handleOpenModal(CUSTOM_QUOTE)} className="btn-secondary hover:!border-shell hover:!bg-white">
              Discuss a custom project
            </button>
          </div>
        </div>
      </div>

      <WebsitePlanModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} selectedPlan={selectedPlan} />
    </section>
  );
}
