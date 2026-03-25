import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-2xl font-bold tracking-wider text-primary font-sans">
              AURUM
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground font-[family-name:var(--font-body)]">
              An extraordinary dining experience where culinary artistry meets timeless elegance. Every dish tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary font-[family-name:var(--font-body)]">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/about", label: "Our Story" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Reservations" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary font-[family-name:var(--font-body)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary font-[family-name:var(--font-body)]">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground font-[family-name:var(--font-body)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>42 Golden Lane, Mayfair, London W1K 3AB</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-[family-name:var(--font-body)]">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>+44 20 7946 0958</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-[family-name:var(--font-body)]">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>reservations@aurum.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary font-[family-name:var(--font-body)]">
              Opening Hours
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground font-[family-name:var(--font-body)]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="flex flex-col gap-1">
                  <span>Mon - Fri: 12:00 - 22:00</span>
                  <span>Sat - Sun: 11:00 - 23:00</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground font-[family-name:var(--font-body)]">
            &copy; {new Date().getFullYear()} Aurum Restaurant. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Instagram", "Facebook", "Twitter"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs uppercase tracking-widest text-muted-foreground transition-colors duration-200 hover:text-primary font-[family-name:var(--font-body)]"
                aria-label={`Follow us on ${social}`}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
