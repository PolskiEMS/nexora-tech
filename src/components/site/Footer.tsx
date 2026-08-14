import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { navItems } from "./Navbar";

const offices = ["Warszawa (HQ)", "Berlin", "Amsterdam", "Austin"];

export function Footer() {
  return (
    <footer className="gradient-ink mt-24 text-ink-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="lg:col-span-1">
          <Logo tone="dark" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-foreground/65">
            Projektujemy i budujemy oprogramowanie dla firm działających na rynkach
            międzynarodowych. Treść placeholderowa — łatwa do podmiany.
          </p>
        </div>

        <nav aria-label="Nawigacja w stopce">
          <h2 className="text-sm font-semibold tracking-[0.16em] text-ink-foreground/50 uppercase">
            Nawigacja
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-ink-foreground/75 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] text-ink-foreground/50 uppercase">
            Biura
          </h2>
          <ul className="mt-4 space-y-2.5">
            {offices.map((office) => (
              <li
                key={office}
                className="flex items-center gap-2 text-sm text-ink-foreground/75"
              >
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {office}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] text-ink-foreground/50 uppercase">
            Kontakt
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                className="flex items-center gap-2 text-ink-foreground/75 transition-colors hover:text-primary"
                href="mailto:hello@nexoratech.example"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                hello@nexoratech.example
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-2 text-ink-foreground/75 transition-colors hover:text-primary"
                href="tel:+48000000000"
              >
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                +48 000 000 000
              </a>
            </li>
            <li className="text-ink-foreground/60">
              ul. Przykładowa 12, 00-001 Warszawa
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ink-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NEXORA TECH. Wszelkie prawa zastrzeżone.</p>
          <p>Polityka prywatności · Regulamin · Cookies (placeholder)</p>
        </div>
      </div>
    </footer>
  );
}
