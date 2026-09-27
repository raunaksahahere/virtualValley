"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Megaphone, 
  Rocket, 
  Sparkles, 
  Zap, 
  ArrowRight, 
  TrendingUp, 
  Target, 
  CheckCircle2, 
  Layers, 
  Flame, 
  Globe2, 
  BarChart3,
  Share2,
  Cpu
} from "lucide-react";
import BookingModal from "./BookingModal";

export default function YouniqueCollaboration() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <motion.div
      id="collaboration"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="mt-28 relative"
    >
      {/* Ambient decorative glow */}
      <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[350px] bg-gradient-to-r from-accent-cyan/15 via-[#00E5FF]/10 to-primary/10 blur-[90px] rounded-full -z-10" />

      {/* Main Container Card */}
      <div className="relative overflow-hidden rounded-[2.5rem] border border-border/80 bg-gradient-to-b from-white/90 via-surface-secondary/80 to-surface/50 p-6 md:p-12 lg:p-14 shadow-[0_24px_64px_rgba(8,31,92,0.08)] backdrop-blur-md">
        
        {/* Subtle background circuit/grid pattern */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #081F5C 1px, transparent 0)`,
            backgroundSize: "28px 28px"
          }}
        />

        {/* Top Badges & Announcement Banner */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-primary/10">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent-cyan">
              Strategic Partnership
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-green" />
            <span>Digital Infrastructure × Creative Marketing Powerhouse</span>
          </div>
        </div>

        {/* Main Section Header */}
        <div className="relative z-10 mt-8 text-center max-w-4xl mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1 text-xs font-bold uppercase tracking-[0.28em] text-heading">
            <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
            <span>Joint Force Multiplier</span>
          </div>

          {/* Heading with YOUNIQUE prominently highlighted */}
          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-heading md:text-5xl lg:text-6xl leading-[1.15]">
            Powering Digital Growth with{" "}
            <span className="relative inline-block my-1 md:my-0 px-2 py-0.5">
              {/* Highlight Background Glow */}
              <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-cyan/20 via-[#00E5FF]/20 to-accent-cyan/20 blur-md -z-10" />
              
              {/* Highlighted Name */}
              <span className="relative z-10 font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#081F5C] via-[#334EAC] to-[#0099FF] drop-shadow-[0_2px_12px_rgba(51,78,172,0.3)]">
                YOUNIQUE
              </span>

              {/* Animated underline */}
              <motion.span 
                className="absolute -bottom-1 left-2 right-2 h-[3.5px] rounded-full bg-gradient-to-r from-accent-cyan via-[#00E5FF] to-accent-cyan"
                animate={{ scaleX: [0.9, 1.05, 0.9], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </h3>

          {/* Marketing Company Callout Pill */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-cyan/40 bg-white/90 px-4 py-1.5 shadow-[0_4px_16px_rgba(51,78,172,0.12)]">
              <Megaphone className="h-4 w-4 text-accent-cyan animate-pulse" />
              <span className="text-xs md:text-sm font-bold tracking-wide text-heading">
                Official Marketing Company Partner
              </span>
            </div>
          </div>

          {/* Descriptive Copy */}
          <p className="mt-6 max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-text">
            Virtual Valley has joined forces with <strong className="font-bold text-heading">YOUNIQUE</strong>, 
            a visionary marketing powerhouse. While we build world-class digital platforms, AI automation, and high-performance web systems, 
            <strong className="text-accent-cyan"> YOUNIQUE</strong> accelerates market penetration through high-converting ad campaigns, viral brand storytelling, and unstoppable client acquisition.
          </p>
        </div>

        {/* ============================================================= */}
        {/* INTERACTIVE SYNERGY BRIDGE: Virtual Valley × YOUNIQUE */}
        {/* ============================================================= */}
        <div className="relative z-10 mt-14">
          <div className="grid gap-6 lg:grid-cols-11 items-center">
            
            {/* Left Card: Virtual Valley */}
            <div className="lg:col-span-5 rounded-3xl border border-border/70 bg-white/80 p-6 md:p-8 shadow-[0_8px_30px_rgba(8,31,92,0.04)] transition-all duration-300 hover:border-accent-cyan/30 hover:shadow-[0_16px_40px_rgba(8,31,92,0.08)]">
              <div className="flex items-center justify-between mb-5">
                <span className="rounded-full bg-primary/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-heading">
                  Digital Architecture
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Rocket className="h-5 w-5 text-heading" />
                </div>
              </div>

              <h4 className="font-display text-2xl font-bold text-heading">
                Virtual Valley
              </h4>
              <p className="mt-1 text-xs font-semibold text-muted">
                Systems, Engineering & Conversion Foundation
              </p>

              <div className="my-5 h-px bg-border/60" />

              <ul className="space-y-3">
                {[
                  "Ultra-Fast Next.js Websites & Web Platforms",
                  "AI Automation, Chatbots & CRM Integrations",
                  "Conversion-Engineered Landing Architecture",
                  "Scalable Technical Infrastructure & Local SEO"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text">
                    <CheckCircle2 className="h-4 w-4 text-accent-cyan shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center Nexus / Collaboration Node */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center my-2 lg:my-0">
              <div className="relative flex items-center justify-center">
                {/* Looping pulse ring */}
                <motion.div 
                  className="absolute h-16 w-16 rounded-full border border-accent-cyan/40 bg-accent-cyan/10"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                />
                
                {/* Central Icon */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent-cyan text-white shadow-[0_8px_24px_rgba(51,78,172,0.35)]">
                  <Zap className="h-5 w-5 text-[#00E5FF]" />
                </div>
              </div>

              <span className="mt-2 text-[10px] font-extrabold uppercase tracking-widest text-accent-cyan">
                SYNERGY
              </span>
            </div>

            {/* Right Card: YOUNIQUE (Highlighted as Marketing Company) */}
            <div className="lg:col-span-5 rounded-3xl border-2 border-accent-cyan/35 bg-gradient-to-br from-white/95 to-accent-cyan/[0.04] p-6 md:p-8 shadow-[0_12px_40px_rgba(51,78,172,0.12)] transition-all duration-300 hover:border-accent-cyan hover:shadow-[0_20px_50px_rgba(51,78,172,0.18)] relative overflow-hidden">
              {/* Corner marketing spotlight glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-accent-cyan/15 blur-2xl" />

              <div className="flex items-center justify-between mb-5">
                <span className="rounded-full bg-gradient-to-r from-accent-cyan to-[#0099FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                  Marketing Powerhouse
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-cyan/15 text-accent-cyan">
                  <Megaphone className="h-5 w-5 text-accent-cyan" />
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <h4 className="font-display text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#081F5C] via-[#334EAC] to-[#0099FF]">
                  YOUNIQUE
                </h4>
                <span className="text-[11px] font-extrabold text-accent-cyan uppercase tracking-widest">
                  Marketing
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-muted">
                Creative Brand Strategy, Viral Media & Client Acquisition
              </p>

              <div className="my-5 h-px bg-accent-cyan/20" />

              <ul className="space-y-3">
                {[
                  "Performance Paid Advertising (Meta, Google, LinkedIn)",
                  "Creative Brand Narratives & Viral Social Strategy",
                  "High-Engagement Content Production & Influencer PR",
                  "Targeted Funnels that Turn Cold Traffic into Revenue"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-heading font-medium">
                    <CheckCircle2 className="h-4 w-4 text-accent-cyan shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* ============================================================= */}
        {/* COLLABORATIVE ADVANTAGE TILES (What Clients Receive) */}
        {/* ============================================================= */}
        <div className="relative z-10 mt-12 grid gap-6 md:grid-cols-3">
          
          {/* Pillar 1 */}
          <div className="rounded-2xl border border-border/80 bg-white/70 p-6 shadow-sm hover:border-accent-cyan/30 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan mb-4">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h5 className="font-display text-lg font-bold text-heading">
              Zero Funnel Leakage
            </h5>
            <p className="mt-2 text-sm leading-relaxed text-text">
              Marketing campaigns without rock-solid tech waste ad spend. Our web platforms are tailor-built to convert every ounce of traffic <strong className="text-heading font-semibold">YOUNIQUE</strong> sends.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="rounded-2xl border border-border/80 bg-white/70 p-6 shadow-sm hover:border-accent-cyan/30 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
              <Target className="h-5 w-5" />
            </div>
            <h5 className="font-display text-lg font-bold text-heading">
              Hyper-Targeted Acquisition
            </h5>
            <p className="mt-2 text-sm leading-relaxed text-text">
              <strong className="text-heading font-semibold">YOUNIQUE</strong> deploys laser-focused marketing strategies to place your business in front of the exact high-value prospects searching for your services.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="rounded-2xl border border-border/80 bg-white/70 p-6 shadow-sm hover:border-accent-cyan/30 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan mb-4">
              <Layers className="h-5 w-5" />
            </div>
            <h5 className="font-display text-lg font-bold text-heading">
              Unified Growth Squad
            </h5>
            <p className="mt-2 text-sm leading-relaxed text-text">
              No more juggling between separated developers and marketing freelancers. You gain a unified alliance delivering technology and creative marketing under one master strategy.
            </p>
          </div>

        </div>

        {/* Bottom CTA Strip */}
        <div className="relative z-10 mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-heading via-[#0B256B] to-[#123282] p-6 md:p-8 text-white shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
              Accelerate Your Enterprise
            </span>
            <h4 className="font-display text-xl md:text-2xl font-bold text-white">
              Ready to harness the combined power of Virtual Valley & <span className="text-[#00E5FF]">YOUNIQUE</span>?
            </h4>
            <p className="text-xs md:text-sm text-white/80">
              Get an end-to-end audit covering both your technical foundation and marketing growth strategy.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00E5FF] px-6 py-3.5 text-xs md:text-sm font-bold text-heading shadow-[0_0_24px_rgba(0,229,255,0.4)] transition-all duration-300 hover:bg-white hover:scale-105"
            >
              <span>Book Joint Strategy Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        selectedService="Marketing & Digital Growth Synergy"
      />
    </motion.div>
  );
}
