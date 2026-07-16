import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Informatable LLC — Hudson Valley IT Consultant",
  description:
    "Informatable LLC is a Hopewell Junction, NY based IT consultancy led by Chris Ielmoni, with 20+ years of full-stack technology experience.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="stat-label font-mono text-xs text-blue uppercase mb-3">About</p>
      <h1 className="font-display text-4xl font-semibold text-navy tracking-tight mb-8">
        Senior Expertise, Local Roots
      </h1>

      <div className="prose-none space-y-6 text-ink leading-relaxed">
        <p>
          Informatable LLC was founded by Chris Ielmoni, an IT consultant with
          more than 20 years of hands-on experience across the full
          technology stack &mdash; support, infrastructure, security, and
          custom software development. Based in Hopewell Junction, Chris
          started Informatable to give Hudson Valley businesses direct access
          to senior-level IT expertise, without routing every question
          through a call center or a junior technician learning on the job.
        </p>
        <p>
          Most small and mid-size businesses in the region don&rsquo;t have a
          dedicated IT department. They have a generalist stretched too thin,
          an outside vendor who takes days to call back, or nothing at all
          until something breaks. Informatable exists to close that gap:
          reliable, responsive, and technically deep support from someone who
          actually understands your systems.
        </p>
        <p>
          What sets Informatable apart is breadth. Most consultants
          specialize in one lane &mdash; support, or security, or
          development. Chris covers all three, which means fewer vendors to
          manage and fewer things falling through the cracks between them.
        </p>
      </div>

      <div className="mt-14 grid sm:grid-cols-3 gap-6 text-center">
        <div className="border border-navy/10 rounded-lg p-6">
          <p className="font-display text-2xl font-semibold text-navy">20+</p>
          <p className="stat-label font-mono text-[11px] text-muted mt-1">YEARS EXPERIENCE</p>
        </div>
        <div className="border border-navy/10 rounded-lg p-6">
          <p className="font-display text-2xl font-semibold text-navy">Full-Stack</p>
          <p className="stat-label font-mono text-[11px] text-muted mt-1">SUPPORT + SECURITY + DEV</p>
        </div>
        <div className="border border-navy/10 rounded-lg p-6">
          <p className="font-display text-2xl font-semibold text-navy">Local</p>
          <p className="stat-label font-mono text-[11px] text-muted mt-1">HOPEWELL JUNCTION, NY</p>
        </div>
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/contact"
          className="inline-block rounded-full bg-navy text-white font-medium px-7 py-3 hover:bg-blue transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
