"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/thevirtualvalley/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61589295369603", icon: Facebook },
];

const serviceLinks = [
  { label: "Website Development", href: "/#services" },
  { label: "Website Repair & Maintenance", href: "/#services" },
  { label: "Social Media Management", href: "/#services" },
  { label: "Request a proposal", href: "/#contact" },
];

const companyLinks = [
  { label: "About", href: "/#about" },
  { label: "Client reviews", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
  { label: "Blog", href: "/blog" },
];

const linkClass = "inline-flex min-h-9 items-center text-base text-text hover:text-lime";

export default function Footer() {
  return (
    <footer className="dark-section pb-8 pt-20 md:pt-28">
      <div className="section-shell">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-4">
              <Image src="/logo.png" alt="" width={72} height={72} className="h-14 w-14 object-contain" />
              <span className="display-md">Virtual Valley</span>
            </Link>
            <p className="mt-5 max-w-sm text-base leading-relaxed">
              Premium digital agency services for brands that want better websites, sharper social media, and more credible digital presence.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={`Visit Virtual Valley on ${label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white hover:border-lime hover:bg-lime hover:text-lime-ink"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base text-muted">Services</h3>
            <ul className="mt-3">
              {serviceLinks.map((link) => (
                <li key={link.label}><Link className={linkClass} href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base text-muted">Company</h3>
            <ul className="mt-3">
              {companyLinks.map((link) => (
                <li key={link.label}><Link className={linkClass} href={link.href}>{link.label}</Link></li>
              ))}
              <li><a className={linkClass} href="mailto:contact@thevirtualvalley.com">contact@thevirtualvalley.com</a></li>
              <li className="pt-1 text-base">Kolkata, West Bengal, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="text-base text-muted">© {new Date().getFullYear()} Virtual Valley. All rights reserved.</span>
            <Link className={linkClass} href="/privacy-policy">Privacy Policy</Link>
            <Link className={linkClass} href="/terms-of-service">Terms of Service</Link>
            <Link className={linkClass} href="/refund-policy">Refund Policy</Link>
          </div>
          <a href="#top" className={linkClass}>Back to top</a>
        </div>
      </div>
    </footer>
  );
}
