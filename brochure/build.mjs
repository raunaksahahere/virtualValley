// Builds public/Brochure.pdf (rupees), Brochure-USD.pdf and Brochure-UK.pdf (pounds). Run with `npm run brochure`.
// Needs Node 22.18+ (imports TypeScript directly), Google Chrome, and a network
// connection for the Host Grotesk font. Set CHROME to use another Chrome binary.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Building2, Code2, GraduationCap, MapPin, Megaphone, Palette, Rocket, Search, ShoppingCart, Smartphone, Store, UtensilsCrossed } from "lucide-react";
import { PRICING_PROMISES, SERVICE_PRICES, WEBSITE_PLANS } from "../data/pricing.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.resolve(process.argv[2] ?? path.join(here, "../public"));
const asset = (file) => pathToFileURL(path.join(here, file)).href;
const esc = (text) => text.replace(/&/g, "&amp;");
const each = (items, render) => items.map(render).join("");

// UK prices are worked out from the dollar prices: about £0.75 per $1, rounded to the nearest £5.
const POUNDS_PER_DOLLAR = 0.75;
const priceIn = (price, currency) => {
  if (currency !== "GBP") return price[currency];
  const dollars = Number(price.USD.replace(/[^0-9.]/g, ""));
  return dollars ? `£${Math.max(5, Math.round((dollars * POUNDS_PER_DOLLAR) / 5) * 5).toLocaleString("en-GB")}` : price.USD;
};

// Google serves static TrueType files to non-browser clients. Chrome embeds those
// as real fonts, whereas the variable font ends up as rougher Type 3 glyphs.
const fontResponse = await fetch("https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&display=block");
if (!fontResponse.ok) throw new Error(`Could not load Host Grotesk: ${fontResponse.status}`);
const fontCss = await fontResponse.text();

const icon = (component) => `<span class="icon">${renderToStaticMarkup(createElement(component, { size: 20, strokeWidth: 1.6 }))}</span>`;
const SERVICE_ICONS = [Code2, Palette, MapPin, Megaphone, Search, Smartphone];
const AUDIENCE_ICONS = [UtensilsCrossed, Store, Rocket, GraduationCap, ShoppingCart, Building2];

const VALUES = ["Customer first", "Quality over quantity", "Transparent communication", "Long-term partnerships"];
const STATS = [["100+", "Projects delivered"], ["7+", "Service lines"], ["100%", "Client-focused"]];

const SERVICES = [
  ["Website development", "Modern, high-performing websites and web apps for businesses that need a strong digital foundation.",
    ["Business", "Corporate", "Restaurant", "Portfolio", "School", "Hospital", "Landing pages", "E-commerce", "Dashboards", "Web apps"]],
  ["Branding", "A cohesive visual identity that makes your business look polished, memorable and trusted.",
    ["Logo design", "Brand identity", "Business cards", "Brochures", "Flyers", "Restaurant menus", "Packaging", "Social media branding", "Presentations"]],
  ["Online presence", "Get discovered across the maps, listings and social platforms where your customers are already searching.",
    ["Google Business", "Apple Maps", "Justdial", "Swiggy", "Zomato", "TripAdvisor", "Instagram", "Facebook", "WhatsApp Business"]],
  ["Digital marketing", "Targeted campaigns that drive visibility, leads and measurable growth across paid channels.",
    ["Google Ads", "Meta Ads", "Lead generation", "Retargeting", "Location targeting", "Conversion campaigns", "Brand awareness"]],
  ["SEO", "A complete optimization system built for traffic, speed and rankings.",
    ["Keyword research", "Technical SEO", "Local SEO", "On-page SEO", "Content optimization", "Speed optimization", "Mobile optimization", "Link building", "Reporting"]],
  ["Mobile and custom technology", "Practical digital tools and custom applications that streamline operations and improve user experience.",
    ["Android", "iOS", "Restaurant apps", "Booking systems", "Business apps", "Inventory systems", "Custom applications"]],
];

const REASONS = [
  ["Premium designs", "Custom-built solutions that reflect your brand's unique personality."],
  ["Affordable pricing", "Premium quality at accessible pricing, with no compromise."],
  ["Fast delivery", "Streamlined processes without compromising quality."],
  ["Dedicated support", "Ongoing updates, maintenance and optimization."],
  ["Transparent process", "Clear communication throughout every project."],
  ["Modern technologies", "A modern, secure and scalable technology stack."],
  ["Business-focused", "Every decision focuses on leads, conversions and growth."],
  ["Scalable solutions", "Technology that grows with your business."],
];

const RESULTS = [
  ["Poor digital presence", "Professional online presence"],
  ["Outdated website", "Modern website"],
  ["Inconsistent branding", "Consistent brand identity"],
  ["Low search visibility", "Better discoverability"],
  ["Manual processes", "Streamlined digital systems"],
];

const AUDIENCES = [
  ["Restaurants and cafés", "Digital menus, websites, ordering, online presence, WhatsApp"],
  ["Local businesses", "Websites, local SEO, Google Business, lead generation"],
  ["Startups", "Landing pages, websites, branding, digital products"],
  ["Schools and clinics", "Professional websites, information systems, digital presence"],
  ["E-commerce", "Online stores, payments, products, orders"],
  ["Enterprises and professionals", "Corporate websites, automation, analytics, custom applications"],
];

const PROCESS = [
  ["Discovery call", "Understand goals and audience."],
  ["Planning and strategy", "Research, scope and roadmap."],
  ["Design and prototyping", "Modern UI/UX and prototypes."],
  ["Development and build", "Develop with performance focus."],
  ["Testing and quality assurance", "Cross-device QA and responsiveness."],
  ["Launch and deployment", "Deploy, optimize and monitor."],
  ["Support and optimization", "Maintenance and continuous improvement."],
];

const FIRST_CALL = [
  ["Business analysis", "Understand your current situation and challenges."],
  ["Strategy discussion", "Define a customized approach."],
  ["Solution recommendations", "Identify the right digital solutions."],
  ["Transparent pricing", "Receive a detailed, no-obligation quote."],
  ["Next steps", "Get a clear project roadmap."],
];

const tick = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function render(currency) {
let number = 1;
const page = (section, content, className = "") => `<section class="page ${className}"><div class="running"><span>Virtual Valley</span><span>${section}</span></div>${content}
  <footer><a href="https://www.thevirtualvalley.com">www.thevirtualvalley.com</a><span>${++number}</span></footer></section>`;

return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Virtual Valley: services and pricing</title>
<style>
${fontCss}
@page { size: 210mm 297mm; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font: 400 10.5pt/1.5 "Host Grotesk", sans-serif; color: var(--text); --shell: #1c1c1d; --lime: #f5ff7d; --paper: #f8f5f0; --ink: #0d0d0c; --text: #44413d; --muted: #5c5955; --accent: #b0460c; --line: #d3c9ba; }
a { color: inherit; text-decoration: none; }
ul, ol { list-style: none; }
h1, h2, h3, h4 { font-weight: 400; color: var(--ink); }
.running { display: flex; justify-content: space-between; font-size: 9pt; color: var(--muted); border-bottom: .2mm solid var(--line); padding-bottom: 2.5mm; margin-bottom: 11mm; }
.icon { display: flex; align-items: center; justify-content: center; width: 10mm; height: 10mm; border-radius: 3mm; background: var(--shell); color: var(--lime); margin-bottom: 3.5mm; }
.page { position: relative; width: 210mm; height: 297mm; padding: 11mm 18mm 24mm; background: var(--paper); overflow: hidden; break-after: page; display: flex; flex-direction: column; }
.page:last-child { break-after: auto; }
.dark { background: var(--shell); --ink: #fff; --text: #d0d0d2; --muted: #b2b2b5; --accent: var(--lime); --line: #545457; color: var(--text); }
footer { position: absolute; left: 18mm; right: 18mm; bottom: 11mm; display: flex; justify-content: space-between; font-size: 9pt; color: var(--muted); }
h2 { font-size: 38pt; line-height: 1.02; letter-spacing: -0.03em; text-wrap: balance; }
h3 { font-size: 22pt; line-height: 1.1; letter-spacing: -0.02em; }
h4 { font-weight: 500; font-size: 13pt; line-height: 1.25; letter-spacing: -0.01em; }
.lede { font-size: 13pt; line-height: 1.5; max-width: 140mm; margin-top: 7mm; }
.accent { color: var(--accent); }
.push { margin-top: auto !important; }

.page.cover { background: var(--shell); padding: 7mm; }
.panel { flex: 1; border-radius: 0 8mm 8mm 8mm; background: var(--paper); position: relative; padding: 46mm 12mm 0; }
.tab { position: absolute; top: -.4mm; left: -.4mm; height: 21.4mm; padding: 0 9mm 3mm 3mm; background: var(--shell); border-bottom-right-radius: 8mm; display: flex; align-items: center; gap: 3mm; color: #fff; font-size: 15pt; letter-spacing: -0.02em; }
.tab img { width: 13mm; }
.tab::before, .tab::after { content: ""; position: absolute; width: 8mm; height: 8mm; background: radial-gradient(circle at 100% 100%, transparent 7.95mm, var(--shell) 8mm); }
.tab::before { left: 100%; top: 0; } .tab::after { top: 100%; left: 0; }
.cover h1 { position: relative; z-index: 1; font-size: 74pt; line-height: .96; letter-spacing: -0.04em; }
.panel > img { position: absolute; width: 154mm; left: 21mm; bottom: 6mm; }
.kind { position: absolute; right: 12mm; top: 9mm; font-size: 11pt; color: var(--ink); }
.base { display: flex; justify-content: space-between; align-items: end; gap: 20mm; color: #fff; padding: 9mm 6mm 5mm; font-size: 13pt; line-height: 1.4; }
.base p { max-width: 95mm; }

.two { display: grid; grid-template-columns: 1fr 1fr; column-gap: 10mm; }
.three { display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 7mm; }
.rule { border-top: .3mm solid var(--ink); padding-top: 4mm; }
.statement p { font-size: 15pt; line-height: 1.4; color: var(--ink); margin-top: 8mm; letter-spacing: -0.01em; }
.values { border-bottom: .2mm solid var(--line); }
.values li { border-top: .2mm solid var(--line); padding: 3.8mm 0; font-size: 14pt; color: var(--ink); }
.stats { background: var(--lime); margin: 0 -11mm; border-radius: 8mm; padding: 9mm 11mm 10mm; color: #131400; }
.stats b { display: block; font-weight: 400; font-size: 46pt; line-height: 1.1; letter-spacing: -0.04em; }

.services { gap: 4mm; margin: 9mm -8mm 0; flex: 1; grid-auto-rows: 1fr; }
.card { background: #fff; border-radius: 6mm; padding: 5mm 6mm 4mm; }
.card .icon { float: right; margin: 0 0 1mm 3mm; }
.services p { margin: 1.5mm 0 3mm; min-height: 16.7mm; clear: none; }
.services ul { clear: both; columns: 2; column-gap: 5mm; font-size: 9.5pt; color: var(--ink); border-top: .2mm solid var(--line); padding-top: 2.5mm; }
.services li { break-inside: avoid; line-height: 1.6; }

.plans { grid-template-columns: repeat(3, 1fr); display: grid; gap: 4mm; margin: 13mm -8mm 0; }
.plan { border: .3mm solid #8a8782; border-radius: 6mm; padding: 6mm 5.5mm; background: var(--paper); color: var(--text); }
.plan.dark { background: var(--shell); border-color: var(--shell); color: var(--text); }
.plan header { display: flex; justify-content: space-between; align-items: center; }
.plan h3 { font-size: 18pt; }
.badge { background: var(--lime); color: #131400; border-radius: 9mm; padding: .7mm 2.6mm; font-size: 8.5pt; }
.price { margin: 6mm 0 5mm; color: var(--ink); white-space: nowrap; }
.price b { font-weight: 400; font-size: 30pt; line-height: 1; letter-spacing: -0.04em; }
.price span, .unit { font-weight: 400; color: var(--muted); }
.plan li { display: flex; gap: 2mm; border-top: .2mm solid var(--line); padding: 2.35mm 0; font-size: 10pt; line-height: 1.35; }
.plan svg { width: 3.6mm; height: 3.6mm; flex: none; margin-top: .4mm; color: var(--accent); }
table { width: 100%; border-collapse: collapse; text-align: left; }
th { font-weight: 400; color: var(--ink); }
td, th { padding: 2.1mm 0; border-bottom: .2mm solid var(--line); width: 25%; }
thead th { border-color: var(--ink); }

.prices { margin-top: 9mm; border-bottom: .3mm solid var(--ink); }
.group { display: grid; grid-template-columns: 60mm 1fr; border-top: .3mm solid var(--ink); padding: 4mm 0; }
.group div { display: flex; justify-content: space-between; padding: 1.95mm 0; border-bottom: .2mm solid var(--line); font-size: 12pt; }
.group div:last-child { border: 0; }
.group dd { font-weight: 500; color: var(--ink); font-variant-numeric: tabular-nums; }
.pills { display: flex; flex-wrap: wrap; gap: 1.8mm; margin-top: 7mm; color: var(--ink); }
.pills li { border: .3mm solid var(--ink); border-radius: 9mm; padding: 1mm 2.9mm; font-size: 9.5pt; white-space: nowrap; }

.reasons { row-gap: 5mm; margin-top: 10mm; }
.reasons li { border-top: .2mm solid var(--line); padding-top: 3mm; }
.results { background: var(--paper); margin: 0 -11mm; padding: 7mm 11mm 6mm; border-radius: 8mm; --ink: #0d0d0c; --text: #44413d; --muted: #5c5955; --line: #d3c9ba; color: var(--muted); }
.results h3 { margin-bottom: 5mm; }
.results td, .results th { width: 50%; font-size: 12pt; }
.results td:last-child { color: var(--ink); }

.audiences { row-gap: 5mm; margin-top: 7mm; }
.audiences .icon { width: 8.5mm; height: 8.5mm; margin-bottom: 2.5mm; }
.audiences p { margin-top: 1.5mm; }
.process { margin-top: 5mm; border-bottom: .2mm solid var(--line); }
.process li { display: grid; grid-template-columns: 12mm 1fr 1fr; border-top: .2mm solid var(--line); padding: 2.1mm 0; align-items: baseline; }

.contact h2 { font-size: 60pt; letter-spacing: -0.04em; }
.calls { margin-top: 5mm; border-bottom: .2mm solid var(--line); }
.calls li { display: grid; grid-template-columns: 1fr 1.3fr; border-top: .2mm solid var(--line); padding: 3mm 0; align-items: baseline; }
.contact .logo { position: absolute; right: 16mm; top: 92mm; width: 62mm; }
.reach { background: var(--lime); color: #131400; margin: 0 -11mm; border-radius: 8mm; padding: 10mm 11mm; display: grid; grid-template-columns: 1fr 1.35fr; gap: 10mm; align-items: end; }
.reach h3 { color: #131400; font-size: 27pt; }
.reach dl { display: grid; grid-template-columns: auto 1fr; gap: 1.5mm 6mm; font-size: 12pt; }
</style></head><body>

<section class="page cover">
  <div class="panel">
    <div class="tab"><img src="${asset("logo-dark.jpg")}" alt="">Virtual Valley</div>
    <p class="kind">Services and pricing</p>
    <h1>We build.<br>You dominate.</h1>
    <img src="${asset("cover-art.jpg")}" alt="">
  </div>
  <div class="base"><p>Premium digital solutions for businesses that want to grow faster.</p><a href="https://www.thevirtualvalley.com">www.thevirtualvalley.com</a></div>
</section>

${page("About us", `
  <h2>Building businesses for the digital age</h2>
  <p class="lede">Virtual Valley is a full-service digital agency dedicated to helping businesses establish, improve and expand their online presence through modern technology and business-focused strategy.</p>
  <div class="two statement" style="margin-top:13mm">
    <div class="rule"><h4 class="accent">Our mission</h4><p>Empower businesses of all sizes with world-class digital solutions that drive real growth and measurable results.</p></div>
    <div class="rule"><h4 class="accent">Our vision</h4><p>Become the most trusted digital partner for businesses seeking sustainable growth through innovative technology.</p></div>
  </div>
  <div class="two" style="margin-top:13mm"><h3>Our values</h3><ul class="values">${each(VALUES, (v) => `<li>${v}</li>`)}</ul></div>
  <div class="stats three push">${each(STATS, ([value, label]) => `<p><b>${value}</b>${label}</p>`)}</div>`)}

${page("What we do", `
  <h2>Complete digital solutions under one roof</h2>
  <div class="two services">${each(SERVICES, ([name, copy, items], i) => `<div class="card">${icon(SERVICE_ICONS[i])}<h4>${name}</h4><p>${copy}</p><ul>${each(items, (i) => `<li>${i}</li>`)}</ul></div>`)}</div>`)}

${page("Website plans", `
  <h2>Build once.<br>Grow forever.</h2>
  <p class="lede">Website subscription plans. Start with what your business needs today, and upgrade as you grow.</p>
  <div class="plans">${each(WEBSITE_PLANS, (plan) => `<article class="plan ${plan.isPopular ? "dark" : ""}">
    <header><h3>${plan.title}</h3>${plan.isPopular ? `<span class="badge">Most popular</span>` : ""}</header>
    <p>${plan.audience}</p><p class="price"><b>${priceIn(plan.price, currency)}</b> <span>/month</span></p>
    <ul>${each(plan.features, (f) => `<li>${tick}<span>${esc(f)}</span></li>`)}</ul></article>`)}</div>
  <p class="push">Need something else? See individual services on the next page, or ask for a custom quote.</p>`)}

${page("Service pricing", `
  <h2>Services and starting prices</h2>
  <div class="prices">${each(SERVICE_PRICES, ({ group, items }) => `<div class="group" style="display:grid"><h4 style="padding-top:2mm">${group}</h4><dl>${each(items, (i) => `<div><dt>${esc(i.name)}</dt><dd>${priceIn(i.price, currency)}${i.unit ? `<span class="unit">${i.unit}</span>` : ""}</dd></div>`)}</dl></div>`)}</div>
  <ul class="pills">${each(PRICING_PROMISES, (p) => `<li>${p}</li>`)}</ul>
  <p class="push" style="max-width:125mm">All prices are starting prices. Final pricing depends on project scope, features, integrations and business requirements.</p>`)}

${page("Why Virtual Valley", `
  <h2>More than a digital agency</h2>
  <p class="lede">We don't just create digital products. We build digital experiences that help businesses attract customers, build trust and grow.</p>
  <ul class="two reasons">${each(REASONS, ([name, copy]) => `<li><h4>${name}</h4><p>${copy}</p></li>`)}</ul>
  <div class="results push"><h3>Building businesses that people remember</h3>
  <table><thead><tr><th>Before</th><th>After</th></tr></thead><tbody>${each(RESULTS, ([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`)}</tbody></table></div>`, "dark")}

${page("Who we serve", `
  <h2>Built around your business</h2>
  <p class="lede">Whatever your business stage, Virtual Valley builds the digital infrastructure to move it forward.</p>
  <div class="three audiences">${each(AUDIENCES, ([name, copy], i) => `<div class="rule">${icon(AUDIENCE_ICONS[i])}<h4>${name}</h4><p>${copy}</p></div>`)}</div>
  <div class="push"><h3>From idea to digital growth</h3>
  <p style="margin-top:3mm;max-width:140mm">Every project follows a structured, transparent workflow, from the first discovery call to ongoing post-launch optimization and growth support.</p>
  <ol class="process">${each(PROCESS, ([name, copy], i) => `<li><span class="accent">${i + 1}</span><h4>${name}</h4><p>${copy}</p></li>`)}</ol></div>`)}

${page("Get in touch", `
  <h2>Ready to grow your business?</h2>
  <p class="lede" style="max-width:100mm">Let's turn your ideas into powerful digital experiences that drive real business results.</p>
  <img class="logo" src="${asset("logo-large.jpg")}" alt="">
  <div class="push"><h3>What you get when we talk</h3>
  <ul class="calls">${each(FIRST_CALL, ([name, copy]) => `<li><h4>${name}</h4><p>${copy}</p></li>`)}</ul></div>
  <div class="reach" style="margin-top:14mm"><h3>We build.<br>You dominate.</h3>
  <dl><dt>Website</dt><dd><a href="https://www.thevirtualvalley.com">www.thevirtualvalley.com</a></dd><dt>Email</dt><dd><a href="mailto:contact@thevirtualvalley.com">contact@thevirtualvalley.com</a></dd><dt>Instagram</dt><dd><a href="https://www.instagram.com/thevirtualvalley/">@thevirtualvalley</a></dd></dl></div>`, "dark contact")}
<script>
document.fonts.ready.then(() => {
  const broken = [...document.querySelectorAll(".page:not(.cover)")].filter((page) => {
    const limit = page.querySelector("footer").getBoundingClientRect().top;
    return [...page.children].some((child) => child.tagName !== "FOOTER" && child.getBoundingClientRect().bottom > limit);
  });
  document.body.dataset.overflow = broken.map((page) => page.querySelector("footer span").textContent).join(", ") || "none";
});
</script></body></html>`;
}

const work = mkdtempSync(path.join(tmpdir(), "brochure-"));
try {
  const targets = [["INR", "Brochure.pdf"], ["USD", "Brochure-USD.pdf"], ["GBP", "Brochure-UK.pdf"]];
  // ONLY=GBP npm run brochure builds just one file
  for (const [currency, file] of targets.filter(([currency]) => !process.env.ONLY || process.env.ONLY === currency)) {
    const source = path.join(work, `${currency}.html`);
    const output = path.join(outputDir, file);
    writeFileSync(source, render(currency));
    const chrome = (...flags) => execFileSync(process.env.CHROME ?? "google-chrome", [
      "--headless=new", "--allow-file-access-from-files", `--user-data-dir=${path.join(work, "profile")}`,
      "--virtual-time-budget=10000", ...flags, pathToFileURL(source).href,
    ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60_000, maxBuffer: 50_000_000 });

    // Stop before replacing the PDF if any text would run into a page footer
    const overflow = chrome("--dump-dom").match(/data-overflow="([^"]*)"/)?.[1];
    if (overflow !== "none") throw new Error(`Content does not fit on page ${overflow ?? "(layout check did not run)"} of ${file}`);
    chrome("--no-pdf-header-footer", `--print-to-pdf=${output}`);
    console.log(`Wrote ${output}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
