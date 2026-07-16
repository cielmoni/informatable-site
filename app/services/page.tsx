import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Services | Informatable LLC — Hudson Valley IT Support",
  description:
    "Managed IT support, cybersecurity, cloud architecture, and custom application development for Hudson Valley, NYC Metro, and Fairfield County businesses.",
};

const categories = [
  {
    title: "Support & Administration",
    items: [
      "General IT Support",
      "Network Design & Administration",
      "Microsoft 365 / Google Workspace Admin",
      "Disaster Recovery & Backup Planning",
    ],
  },
  {
    title: "Consulting & Strategy",
    items: [
      "General IT Consulting",
      "IT Project Management",
      "Compliance Consulting (HIPAA, PCI/DSS, NIST, ISO)",
      "Fractional CTO / vCIO Services",
    ],
  },
  {
    title: "Development",
    items: [
      "Web Development (PHP, JavaScript, Node.js, WordPress)",
      "Application Development (custom software, APIs, SaaS)",
      "Database Design & Administration (MSSQL, MySQL, ETL, reporting)",
      "AI / Automation Consulting",
    ],
  },
  {
    title: "Infrastructure & Security",
    items: [
      "Cloud Architecture",
      "Enterprise / Solution Architecture",
      "Endpoint Security",
      "Cybersecurity Consulting",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="stat-label font-mono text-xs text-blue uppercase mb-3">Services</p>
      <h1 className="font-display text-4xl font-semibold text-navy tracking-tight mb-4">
        Full-Stack IT, Under One Roof
      </h1>
      <p className="text-muted max-w-2xl mb-14">
        Most businesses juggle three vendors for support, security, and
        development. Informatable handles all of it &mdash; one senior
        consultant, one point of contact, no hand-offs.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {categories.map((cat) => (
          <div key={cat.title} className="border border-navy/10 rounded-lg p-7">
            <h2 className="font-display font-semibold text-xl text-navy mb-4">
              {cat.title}
            </h2>
            <ul className="space-y-2.5">
              {cat.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-ink">
                  <span className="text-blue" aria-hidden>
                    &bull;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-lg bg-skyfield p-10 text-center">
        <h2 className="font-display text-2xl font-semibold text-navy mb-2">
          Not sure what you need?
        </h2>
        <p className="text-muted mb-6">
          Tell us what&rsquo;s broken, slow, or worrying you &mdash;
          we&rsquo;ll help you figure out the right fix.
        </p>
        <Link
          href="/contact"
          className="inline-block rounded-full bg-navy text-white font-medium px-7 py-3 hover:bg-blue transition-colors"
        >
          Talk to Us
        </Link>
      </div>
    </div>
  );
}
