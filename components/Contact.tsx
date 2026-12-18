"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { useCurrency } from "./CurrencyProvider";

const BUDGETS = {
  INR: ["Less than ₹25k", "₹25k - ₹50k", "₹50k - ₹1L", "More than ₹1L"],
  USD: ["Less than $300", "$300 - $600", "$600 - $1,200", "More than $1,200"],
};

const features = ["Strategy Call", "Fast Response", "Google Meet", "Premium Support"];

export default function Contact() {
  const { currency } = useCurrency();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    service: "",
    budget: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error("Failed to send message.");
      
      setStatus("success");
      setFeedback("Message received! We will be in touch shortly.");
      setForm({ name: "", email: "", phone: "", business: "", service: "", budget: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to send your message right now.");
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 px-3 md:px-5">
      <div className="paper light-section grid gap-14 px-5 py-16 md:px-10 md:py-24 xl:grid-cols-2 xl:gap-20 xl:px-14">
        <div>
          <h2 className="display-lg">Let&apos;s build something exceptional</h2>
          <div className="mt-8 max-w-md border-t border-shell pt-5">
            <p className="text-base leading-relaxed md:text-lg">
              Whether you&apos;re launching a startup, modernizing an existing business, automating operations, or growing your online presence, Virtual Valley is ready to help.
            </p>
            <p className="mt-5 text-base text-heading">{features.join(" / ")}</p>
            <p className="mt-5 text-base">
              Reply within 24h. Or write to{" "}
              <a href="mailto:contact@thevirtualvalley.com" className="text-heading underline underline-offset-4 hover:text-accent">
                contact@thevirtualvalley.com
              </a>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid content-start gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-base text-heading">
            Full name
            <input required type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} className="field" />
          </label>
          <label className="grid gap-2 text-base text-heading">
            Email address
            <input required type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} className="field" />
          </label>
          <label className="grid gap-2 text-base text-heading">
            Phone (optional)
            <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={handleChange} className="field" />
          </label>
          <label className="grid gap-2 text-base text-heading">
            Business name (optional)
            <input type="text" name="business" autoComplete="organization" value={form.business} onChange={handleChange} className="field" />
          </label>
          <label className="grid gap-2 text-base text-heading">
            Service required
            <select name="service" value={form.service} onChange={handleChange} className="field">
              <option value="">Select a service</option>
              <option value="website">Premium Website</option>
              <option value="app">App Development</option>
              <option value="automation">AI & Automation</option>
              <option value="marketing">Digital Marketing</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="grid gap-2 text-base text-heading">
            Estimated budget
            <select name="budget" value={form.budget} onChange={handleChange} className="field">
              <option value="">Select a range</option>
              {BUDGETS[currency].map((budget) => (
                <option key={budget} value={budget}>{budget}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-base text-heading md:col-span-2">
            Project details
            <textarea required name="message" value={form.message} onChange={handleChange} rows={5} className="field resize-y" placeholder="Your goals, target audience, and what you're looking to achieve" />
          </label>

          {feedback ? (
            <p role={status === "error" ? "alert" : "status"} className={`rounded-2xl border px-4 py-3 text-base md:col-span-2 ${status === "error" ? "border-red-700 text-red-800" : "border-shell bg-lime text-lime-ink"}`}>
              {feedback}
            </p>
          ) : null}

          <button type="submit" disabled={status === "loading"} className="btn-primary justify-self-start !pl-3 disabled:opacity-70 md:col-span-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-shell">
              <ChevronRight size={16} />
            </span>
            {status === "loading" ? "Sending..." : "Request Proposal"}
          </button>
        </form>
      </div>
    </section>
  );
}
