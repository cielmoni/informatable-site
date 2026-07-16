import Link from "next/link";
import CoverageMap from "@/components/CoverageMap";

const differentiators = [
  "20+ years of real-world IT experience",
  "Local to the Hudson Valley — on-site when you need it",
  "Full-stack capability: support, security, and development under one roof",
  "Direct access to senior talent — no junior hand-offs",
  "Transparent pricing, no long-term contracts",
];

const serviceCategories = [
  {
    title: "Support & Administration",
    desc: "Day-to-day IT support, network design, Microsoft 365 / Google Workspace admin, and backup planning.",
  },
  {
    title: "Consulting & Strategy",
    desc: "Fractional CTO services, IT project management, and compliance consulting for HIPAA, PCI, and NIST.",
  },
  {
    title: "Development",
    desc: "Custom applications, APIs, databases, and automation — built to fit how your business actually runs.",
  },
  {
    title: "Infrastructure & Security",
    desc: "Cloud architecture, endpoint security, and cybersecurity consulting that keeps you ahead of the threat.",
  },
];

const stats = [
  { value: "20+", label: "YEARS EXPERIENCE" },
  { value: "16", label: "SERVICES OFFERED" },
  { value: "6", label: "COUNTIES SERVED" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-skyfield">
        <div className="absolute inset-0 bg-grid-fade bg-grid opacity-60" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="stat-label font-mono text-xs text-blue uppercase mb-4">
              Hopewell Junction, NY &middot; Est. 2026
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-navy leading-tight tracking-tight">
              Local IT Expertise for Hudson Valley Businesses
            </h1>
            <p className="mt-5 text-lg text-muted max-w-md">
              Senior-level IT consulting, cybersecurity, and custom development
              &mdash; without the big agency price tag.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-navy text-white font-medium px-6 py-3 hover:bg-blue transition-colors"
              >
                Get a Free Consultation
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-navy/20 text-navy font-medium px-6 py-3 hover:border-navy transition-colors"
              >
                See Our Services
              </Link>
            </div>
          </div>
          <CoverageMap />
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-navy/10">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-3 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl md:text-4xl font-semibold text-navy">{s.value}</p>
              <p className="stat-label font-mono text-[11px] text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Informatable */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-10">
          Why Businesses Choose Informatable
        </h2>
        <ul className="grid md:grid-cols-2 gap-5">
          {differentiators.map((d) => (
            <li key={d} className="flex gap-3 text-ink">
              <span className="text-signal font-semibold" aria-hidden>
                &#10003;
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Services snapshot */}
      <section className="bg-navy text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              What We Do
            </h2>
            <Link href="/services" className="text-sm text-signal hover:underline">
              View all services &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {serviceCategories.map((c) => (
              <div key={c.title} className="border border-white/15 rounded-lg p-6">
                <h3 className="font-display font-semibold text-lg mb-2">{c.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-4">
          Serving the Hudson Valley, NYC Metro &amp; Western Connecticut
        </h2>
        <p className="text-muted max-w-2xl mx-auto">
          Dutchess, Orange, Ulster, and Putnam Counties &middot; Westchester
          County, NY &middot; Fairfield County, CT &mdash; on-site and remote
          support across the region.
        </p>
      </section>

      {/* CTA */}
      <section className="bg-skyfield py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-3">
            Ready to solve your IT problems?
          </h2>
          <p className="text-muted mb-8">
            Let&rsquo;s talk about what you need. No pressure, no commitment.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-navy text-white font-medium px-8 py-3 hover:bg-blue transition-colors"
          >
            Schedule a Free Call
          </Link>
        </div>
      </section>
    </>
  );
}
