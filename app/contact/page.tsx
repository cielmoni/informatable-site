import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Informatable LLC — Hudson Valley IT Support",
  description:
    "Reach Informatable LLC for IT support, cybersecurity, and development help in Hopewell Junction, NY and across the Hudson Valley.",
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14">
      <div>
        <p className="stat-label font-mono text-xs text-blue uppercase mb-3">Contact</p>
        <h1 className="font-display text-4xl font-semibold text-navy tracking-tight mb-4">
          Let&rsquo;s Talk
        </h1>
        <p className="text-muted mb-10 max-w-md">
          Whether you need immediate IT support or want to discuss a
          longer-term project, we&rsquo;re here. Reach out and we&rsquo;ll get
          back to you within one business day.
        </p>

        <div className="space-y-4 text-ink">
          <p>
            <span className="stat-label font-mono text-[11px] text-muted block mb-1">
              PHONE
            </span>
            <a href="tel:+18457026419" className="text-lg font-medium hover:text-blue">
              (845) 702-6419
            </a>
          </p>
          <p>
            <span className="stat-label font-mono text-[11px] text-muted block mb-1">
              EMAIL
            </span>
            <a href="mailto:info@informatable.com" className="text-lg font-medium hover:text-blue">
              info@informatable.com
            </a>
          </p>
          <p>
            <span className="stat-label font-mono text-[11px] text-muted block mb-1">
              LOCATION
            </span>
            <span className="text-lg font-medium">
              Hopewell Junction, NY
              <br />
              <span className="text-sm text-muted font-normal">
                Serving Hudson Valley, NYC Metro &amp; Western Connecticut
              </span>
            </span>
          </p>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}
