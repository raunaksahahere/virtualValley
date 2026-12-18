"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import ArrowLink from "./ui/ArrowLink";
import SectionHeader from "./ui/SectionHeader";

const stats = [
  { label: "Clients Served", value: 100, suffix: "+" },
  { label: "Projects Completed", value: 100, suffix: "+" },
  { label: "Average Satisfaction", value: 100, suffix: "%" },
  { label: "Years Experience", value: 3, suffix: "+" },
];

const highlights = ["Fast Execution", "Long-Term Support", "Growth Focused"];

const journeySteps = [
  {
    title: "Audit the opportunity",
    copy: "We map the gaps that keep customers from finding and trusting your business.",
  },
  {
    title: "Build the foundation",
    copy: "We connect brand, website, local presence, and a conversion-ready experience.",
  },
  {
    title: "Improve and scale",
    copy: "We measure what works and keep the growth system moving.",
  },
];

const ecosystem = [
  "Website",
  "AI Automation",
  "Digital Branding",
  "App Development",
  "Local SEO",
  "Social",
  "CRM",
  "Content",
  "Analytics",
];

const timelineSteps = [
  "Website Development",
  "Online Presence",
  "Digital Branding",
  "AI Automation",
  "Scale & Growth",
  "Business Success",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 pt-24 md:pt-32">
      <div className="section-shell">
        <SectionHeader title={<>Building businesses that people remember</>}>
          <p>
            Virtual Valley helps startups, local businesses and growing brands build a stronger digital presence through premium websites, AI automation, branding, online presence management, and app development.
          </p>
          <p className="text-heading">{highlights.join(" / ")}</p>
          <ArrowLink href="#contact">Start a conversation</ArrowLink>
        </SectionHeader>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-base text-muted">{stat.label}</dt>
              <dd className="display-lg tabular-nums">
                <CountUp end={stat.value} duration={2} enableScrollSpy scrollSpyOnce />
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-20 overflow-hidden" role="group" aria-label="The complete ecosystem">
        <div className="marquee-track flex">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5 md:gap-7 md:pr-7">
              {ecosystem.map((item) => (
                <li
                  key={item}
                  className="flex h-32 w-56 items-center justify-center rounded-[20px] border border-white/60 bg-surface text-xl tracking-tight text-heading md:h-44 md:w-72 md:text-2xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mt-20 px-3 md:px-5">
        <div className="paper light-section px-5 py-14 md:px-10 md:py-20 xl:px-14">
          <div className="grid gap-8 xl:grid-cols-2 xl:items-end">
            <h3 className="display-lg">How we grow a business</h3>
            <p className="max-w-xl text-base leading-relaxed md:text-lg">
              Most businesses work hard and still grow slowly, because customers cannot find them or cannot trust what they find. We turn that around with a strategy first, then a complete digital foundation, and then continuous improvement.
            </p>
          </div>

          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {journeySteps.map((item, index) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-shell pt-5"
              >
                <span className="text-base text-accent">/ 0{index + 1}</span>
                <h4 className="mt-8 text-2xl leading-tight tracking-tight md:mt-14">{item.title}</h4>
                <p className="mt-3 text-base leading-relaxed">{item.copy}</p>
              </motion.li>
            ))}
          </ol>

          <div className="mt-16 border-t border-border pt-6">
            <h4 className="text-base text-muted">The Valley Pipeline</h4>
            <ol className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3 text-base text-heading">
              {timelineSteps.map((step, index) => (
                <li key={step} className="flex items-center gap-3">
                  <span className={`rounded-full border border-shell px-4 py-2 ${index === timelineSteps.length - 1 ? "bg-shell text-white" : ""}`}>
                    {step}
                  </span>
                  {index < timelineSteps.length - 1 ? <span aria-hidden="true">→</span> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
