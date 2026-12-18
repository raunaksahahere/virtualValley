"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
// BOOK A CALL: import { useState } from "react";
// BOOK A CALL: import BookingModal from "./BookingModal";
import { AppArt, BrandingArt, PresenceArt, WebsiteArt } from "./ServiceArt";
import ArrowLink from "./ui/ArrowLink";
import NotchedCard from "./ui/NotchedCard";
import SectionHeader from "./ui/SectionHeader";

const SERVICES = [
  {
    title: "Website Development",
    valueProp: "High-converting websites designed to build trust and generate more enquiries.",
    art: WebsiteArt,
    perfectFor: ["Startups", "Local Businesses", "E-commerce", "Personal Brands"],
    whatYouGet: ["Premium UI Design", "Mobile Responsive", "Lightning Fast", "SEO Ready", "Admin Dashboard"],
  },
  {
    title: "Digital Branding",
    valueProp: "Build a memorable identity customers instantly recognize.",
    art: BrandingArt,
    perfectFor: ["New Brands", "Rebranding", "Agencies", "Creators"],
    whatYouGet: ["Logo Design", "Brand Identity", "Color Palette", "Typography", "Brand Guidelines"],
  },
  {
    title: "Online Presence",
    valueProp: "Rank higher locally and get discovered where customers search.",
    art: PresenceArt,
    perfectFor: ["Restaurants", "Clinics", "Salons", "Retail Stores"],
    whatYouGet: ["Google Business", "Map Listings", "Local SEO", "Review Management", "Directory Listings"],
  },
  {
    title: "App Development",
    valueProp: "Launch powerful mobile experiences for your customers.",
    art: AppArt,
    perfectFor: ["SaaS Founders", "Retail", "Fitness", "Education"],
    whatYouGet: ["Android", "iOS", "Push Notifications", "Custom Backend", "API Integration"],
  },
];

function ServiceCard({ service, index, onClick }: { service: (typeof SERVICES)[number]; index: number; onClick: () => void }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <NotchedCard label={`/ 0${index + 1}`} onClick={onClick} className="flex h-full w-full flex-col hoverable:h-[500px]">
        {/* Front: gives way to the details on hover where there is a pointer */}
        <span className="relative flex flex-col px-6 pt-16 transition-opacity duration-300 hoverable:h-full hoverable:pb-9 hoverable:group-hover:opacity-0 hoverable:group-focus-visible:opacity-0">
          <span className="mx-auto block h-56 w-full max-w-[300px] hoverable:h-auto hoverable:min-h-0 hoverable:flex-1">
            <service.art />
          </span>
          <span className="mt-4 block text-center text-[1.75rem] leading-[1.08] tracking-tight text-white">{service.title}</span>
        </span>

        {/* Details: always visible on touch screens */}
        <span className="relative flex flex-1 flex-col px-6 pb-7 pt-5 text-base leading-snug text-text transition-opacity duration-500 hoverable:absolute hoverable:inset-0 hoverable:pt-20 hoverable:text-lime-ink hoverable:opacity-0 hoverable:group-hover:opacity-100 hoverable:group-focus-visible:opacity-100">
          <span className="block">{service.valueProp}</span>
          <span className="mt-5 block">
            {service.whatYouGet.map((item) => (
              <span key={item} className="block border-t border-white/20 py-1.5 hoverable:border-lime-ink/25">{item}</span>
            ))}
          </span>
          <span className="mt-4 block text-sm">For {service.perfectFor.join(", ")}</span>
          <span className="mt-auto flex items-center gap-3 pt-6 text-white hoverable:text-lime-ink">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-shell hoverable:bg-lime-ink hoverable:text-lime">
              <ChevronRight size={16} />
            </span>
            Send an enquiry
          </span>
        </span>
      </NotchedCard>
    </motion.li>
  );
}

export default function Services() {
  // BOOK A CALL:
  // const [selectedService, setSelectedService] = useState("");
  // const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="services" className="scroll-mt-16 py-24 md:py-32">
      <div className="section-shell">
        <SectionHeader title="Choose your service">
          <p>
            Every solution is designed to solve a real business problem. Explore our services and send us an enquiry to get started.
          </p>
          <ArrowLink href="/Brochure.pdf" download>Download our brochure to see prices</ArrowLink>
        </SectionHeader>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 2xl:grid-cols-4">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
              // BOOK A CALL: onClick={() => { setSelectedService(service.title); setIsModalOpen(true); }}
              onClick={() => document.getElementById("contact")?.scrollIntoView()}
            />
          ))}
        </ul>
      </div>

      {/* BOOK A CALL: <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} selectedService={selectedService} /> */}
    </section>
  );
}
