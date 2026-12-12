"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import HeroSheets from "./HeroSheets";
import ArrowLink from "./ui/ArrowLink";

const line = {
  hidden: { y: "105%" },
  shown: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

function LayersIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="-mr-[0.12em] inline-block h-[0.86em] w-[0.86em] align-[-0.12em]" fill="none" stroke="#0d0d0c" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M32 33 60 46 32 60 4 46Z" fill="#fbf9f6" />
      <path d="M32 26 60 39 32 53 4 39Z" fill="#fbf9f6" />
      <path d="M32 17 60 30 32 44 4 30Z" fill="#ff9444" />
      <path d="M32 5 60 19 32 33 4 19Z" fill="#fbf9f6" />
      <path d="m23 16 9 8 9-8" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const [moving, setMoving] = useState(true);

  useEffect(() => {
    if (reducedMotion) setMoving(false);
  }, [reducedMotion]);

  return (
    <section className="p-3 md:p-5">
      <div className="paper light-section relative flex min-h-[calc(100svh-1.5rem)] flex-col md:min-h-[calc(100svh-2.5rem)]">
        <div className="notch notch-tl h-14 w-[190px] md:h-[72px] md:w-[230px]" />
        <div className="notch notch-tr h-14 w-14 md:h-[72px] md:w-[76px] 2xl:w-[300px]" />

        <div className="grid flex-1 items-center gap-4 px-5 pb-24 pt-28 md:px-10 md:pt-32 xl:grid-cols-[1.05fr_1fr] xl:px-14 xl:pb-14">
          <div className="relative z-10">
            <motion.h1
              className="display-xl"
              initial="hidden"
              animate="shown"
              transition={{ staggerChildren: 0.1 }}
            >
              <span className="sr-only">Virtual Valley: We build. You dominate.</span>
              {[
                "We build.",
                <><LayersIcon /> You</>,
                "dominate.",
              ].map((content, index) => (
                <span key={index} aria-hidden="true" className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                  <motion.span variants={line} className="block">{content}</motion.span>
                </span>
              ))}
            </motion.h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 md:mt-10">
              <ArrowLink href="#services">View services</ArrowLink>
              <ArrowLink href="#testimonials">Read client reviews</ArrowLink>
            </div>
            <div className="mt-4 max-w-md border-t border-shell pt-4">
              <p className="text-base leading-relaxed text-text">
                Virtual Valley helps startups, local businesses, and growing brands launch a stronger digital presence, with premium design standards and growth-focused strategy.
              </p>
              <p className="mt-3 text-base text-heading">Trusted by 100+ businesses</p>
            </div>
          </div>

          <div className="relative mx-auto aspect-[10/9] w-full max-w-[720px]">
            <HeroSheets moving={moving} />
            <Image
              src="/logo.png"
              alt=""
              width={420}
              height={420}
              priority
              className="logo-float absolute left-[33%] top-[2%] w-[38%] drop-shadow-[0_24px_24px_rgba(28,28,29,0.28)]"
              style={{ animationPlayState: moving ? "running" : "paused" }}
            />
          </div>
        </div>

        <div className="notch notch-br flex h-16 items-center gap-3 pl-5 pr-3 text-sm text-white md:h-[72px] md:pl-7 md:pr-5">
          <span id="motion-label">Motion</span>
          <div role="group" aria-labelledby="motion-label" className="flex gap-1">
            {[true, false].map((value) => (
              <button
                key={String(value)}
                type="button"
                aria-pressed={moving === value}
                onClick={() => setMoving(value)}
                className={`h-11 min-w-12 rounded-full border px-3 ${
                  moving === value ? "border-white bg-white text-shell" : "border-white/40 text-white hover:border-white"
                }`}
              >
                {value ? "On" : "Off"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
