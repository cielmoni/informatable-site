import Link from "next/link";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-navy/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display font-semibold text-lg text-navy tracking-tight">
          Informatable
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink hover:text-blue transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:+18457026419"
          className="flex items-center gap-2 rounded-full bg-navy text-white text-sm font-medium px-4 py-2 hover:bg-blue transition-colors"
        >
          <span aria-hidden>&#9742;</span>
          (845) 702-6419
        </a>
      </div>
    </header>
  );
}
