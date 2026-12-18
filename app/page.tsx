"use client";

import { MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";

import About from "@/components/About";
import CurrencyProvider from "@/components/CurrencyProvider";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

const Services = dynamic(() => import("@/components/Services"), { ssr: false });
const WebsitePlans = dynamic(() => import("@/components/WebsitePlans"), { ssr: false });
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"), { ssr: false });

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <CurrencyProvider>
      <main id="top" className="dark-section">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <WebsitePlans />
        <TestimonialsSection />
        <Contact />
        <Footer />
      </main>
      </CurrencyProvider>
    </MotionConfig>
  );
}
