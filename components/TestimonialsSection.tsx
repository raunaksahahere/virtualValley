"use client";

import { CheckCircle, Loader2, Star } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import CountUp from "react-countup";
import { testimonials } from "../data/testimonials";
import SectionHeader from "./ui/SectionHeader";

const SERVICES = [
  "All",
  "Website Development",
  "Online Presence",
  "AI Automation",
  "App Development",
  "Digital Branding",
];

const PAGE_SIZE = 6;

const stats = [
  { label: "Verified Reviews", value: 100, suffix: "+" },
  { label: "Average Rating", value: 4.9, suffix: "/5", decimals: 1 },
  { label: "Services", value: 7, suffix: "+" },
  { label: "Recommend Us", value: 98, suffix: "%" },
];

export default function TestimonialsSection() {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [formData, setFormData] = useState({ name: "", email: "", service: "", review: "", rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const filteredTestimonials = useMemo(
    () => testimonials.filter((t) => filter === "All" || t.service.includes(filter)),
    [filter],
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");
    
    if (formData.review.length < 20 || formData.review.length > 800) {
      setFormError("Review must be between 20 and 800 characters.");
      return;
    }
    if (!formData.service) {
      setFormError("Please select a service.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, rating: 5 }) 
      });
      
      if (!res.ok) throw new Error("Failed to submit review");
      
      setIsSuccess(true);
      setFormData({ name: "", email: "", service: "", review: "", rating: 5 });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="testimonials" className="scroll-mt-16 py-24 md:py-32">
      <div className="section-shell">
        <SectionHeader title="Trusted by businesses" />

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-base text-muted">{stat.label}</dt>
              <dd className="display-md tabular-nums">
                <CountUp end={stat.value} decimals={stat.decimals ?? 0} duration={2} enableScrollSpy scrollSpyOnce />
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>

        <div role="group" aria-label="Filter reviews by service" className="mt-14 flex flex-wrap gap-2">
          {SERVICES.map((service) => (
            <button
              key={service}
              type="button"
              aria-pressed={filter === service}
              onClick={() => {
                setFilter(service);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`min-h-11 rounded-full border px-5 text-base ${
                filter === service ? "border-lime bg-lime text-lime-ink" : "border-white/40 text-white hover:border-white"
              }`}
            >
              {service}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredTestimonials.slice(0, visibleCount).map((t) => (
            <li key={t.id} className="flex flex-col rounded-[20px] border border-white/60 bg-surface p-6 md:p-7">
              <div className="flex gap-0.5 text-lime" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }, (_, i) => (
                  <Star key={i} size={16} className="fill-current" />
                ))}
              </div>
              <blockquote className="mb-8 mt-5 text-lg leading-relaxed text-heading">{t.review}</blockquote>
              <div className="mt-auto border-t border-border pt-4">
                <p className="text-base text-heading">{t.name}</p>
                <p className="mt-1 text-base text-muted">
                  {t.service[0]}
                  {t.verified ? " / Verified client" : ""}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {visibleCount < filteredTestimonials.length ? (
          <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="btn-secondary mt-8">
            Show more reviews
          </button>
        ) : null}

        <div className="mt-24 grid gap-10 border-t border-border pt-10 xl:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="display-md">Share your experience</h3>
            <p className="mt-4 max-w-sm text-base leading-relaxed">Help others by sharing your journey with Virtual Valley.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-base text-heading">
              Full name
              <input type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="field" />
            </label>
            <label className="grid gap-2 text-base text-heading">
              Email address
              <input type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="field" />
            </label>
            <label className="grid gap-2 text-base text-heading md:col-span-2">
              Service you received
              <select required value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="field">
                <option value="" disabled>Select a service</option>
                {SERVICES.filter((s) => s !== "All").map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-base text-heading md:col-span-2">
              Your review
              <textarea required rows={4} value={formData.review} onChange={(e) => setFormData({ ...formData, review: e.target.value })} className="field resize-y" placeholder="20 to 800 characters" />
            </label>
            {formError ? <p role="alert" className="text-base text-red-300 md:col-span-2">{formError}</p> : null}
            <button type="submit" disabled={isSubmitting || isSuccess} className="btn-primary justify-self-start disabled:opacity-70">
              {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Submitting</> : isSuccess ? <><CheckCircle size={18} /> Submitted</> : "Submit review"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
