import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-white/80 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display font-semibold text-white text-lg mb-2">Informatable LLC</p>
          <p className="text-sm leading-relaxed">
            12 Pamela Rd
            <br />
            Hopewell Junction, NY 12533
          </p>
        </div>

        <div>
          <p className="stat-label text-xs font-mono uppercase text-white/50 mb-3">Contact</p>
          <p className="text-sm mb-1">
            <a href="tel:+18457026419" className="hover:text-white">
              (845) 702-6419
            </a>
          </p>
          <p className="text-sm">
            <a href="mailto:info@informatable.com" className="hover:text-white">
              info@informatable.com
            </a>
          </p>
        </div>

        <div>
          <p className="stat-label text-xs font-mono uppercase text-white/50 mb-3">Service Area</p>
          <p className="text-sm leading-relaxed">
            Dutchess, Orange, Ulster &amp; Putnam Counties, NY · Westchester, NY · Fairfield County, CT
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <span>&copy; {new Date().getFullYear()} Informatable LLC. All rights reserved.</span>
          <Link href="/contact" className="hover:text-white">
            Schedule a free consultation &rarr;
          </Link>
        </div>
      </div>
    </footer>
  );
}
