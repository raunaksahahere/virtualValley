"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Download, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
// BOOK A CALL: import BookingModal from "./BookingModal";

const navItems = [
  { label: "About", href: "#about", section: "about" },
  { label: "Services", href: "#services", section: "services" },
  { label: "Website Plans", href: "#website-plans", section: "website-plans" },
  { label: "Reviews", href: "#testimonials", section: "testimonials" },
  { label: "Contact", href: "#contact", section: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const isHome = pathname === "/";
  // At the top of the home page the bar dissolves into the hero's cut-out corners
  const isDocked = isHome && !isScrolled && !isOpen;
  // BOOK A CALL: const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["about", "services", "website-plans", "testimonials", "contact"];
      const current = sections.findLast((section) => {
        const element = document.getElementById(section);
        if (!element) {
          return false;
        }

        const rect = element.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <div className="dark-section !bg-transparent">
      <div className="fixed inset-x-3 top-3 z-50 md:inset-x-5 md:top-5">
        <nav
          aria-label="Main"
          className={`flex h-14 items-center justify-between rounded-full border transition-colors duration-300 md:h-[72px] ${
            isDocked ? "border-transparent" : "border-white/20 bg-shell"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center gap-2.5 pl-4 md:pl-6 2xl:w-[230px]">
            <Image src="/logo.png" alt="" width={40} height={40} priority className="h-8 w-8 object-contain md:h-10 md:w-10" />
            <span className="whitespace-nowrap text-lg tracking-tight text-white md:text-xl">Virtual Valley</span>
          </Link>

          <div className={`hidden flex-1 2xl:flex ${isDocked ? "justify-start pl-12" : "justify-center"}`}>
            <div
              className={`flex items-center rounded-full border p-1 transition-colors duration-300 ${
                isDocked ? "border-shell" : "border-white/25"
              }`}
            >
              {navItems.map((item) => {
                const isActive = !isDocked && activeSection === item.section;
                return (
                  <a
                    key={item.label}
                    href={resolveHref(item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-2 text-sm ${
                      isActive
                        ? "bg-lime text-lime-ink"
                        : isDocked
                          ? "text-shell hover:bg-shell hover:text-white"
                          : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="hidden shrink-0 items-center justify-end gap-2 pr-4 2xl:flex">
            <a
              href="/Brochure.pdf"
              download
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm text-white hover:border-white"
            >
              <Download size={15} />
              Brochure
            </a>
            {/* BOOK A CALL: make this a <button type="button" onClick={() => setIsBookingModalOpen(true)}> labelled "Book a Call" */}
            <a
              href={resolveHref("#contact")}
              className="inline-flex h-11 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/80 pl-2 pr-4 text-sm text-white hover:border-lime hover:bg-lime hover:text-lime-ink"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-shell">
                <ChevronRight size={16} />
              </span>
              Get a Quote
            </a>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="mr-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white md:mr-3 2xl:hidden"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-[28px] border border-white/20 bg-shell p-5 2xl:hidden"
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={resolveHref(item.href)}
                  className="block border-b border-white/15 py-3.5 text-2xl tracking-tight text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {/* BOOK A CALL:
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setIsOpen(false);
                    setIsBookingModalOpen(true);
                  }}
                >
                  Book a Call
                </button>
                */}
                <a href={resolveHref("#contact")} className="btn-primary" onClick={() => setIsOpen(false)}>
                  Get a Quote
                </a>
                <a href="/Brochure.pdf" download className="btn-secondary" onClick={() => setIsOpen(false)}>
                  <Download size={16} />
                  Brochure
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      {/* BOOK A CALL:
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        selectedService=""
      />
      */}
    </div>
  );
}
