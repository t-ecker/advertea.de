import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { FooterMark } from "./FooterMark";

const { footer } = ui;
const { brands } = footer;

/**
 * Footer auf allen Seiten. Oben der Schriftzug „ADVERTEA“ über die volle Breite, darunter kompakt:
 * kleiner Hinweis für Werbekunden mit Button, zwei Link-Gruppen (macht die Seiten erreichbar, die
 * nicht in der Navigation stehen) und der Projekt-Hinweis. Linie oben und unten.
 * Mobil: untereinander, Platz unten für die Navigations-Pille.
 * TODO: Social Media, sobald es Accounts gibt (docs/aufbau.md → Footer).
 */
export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-y border-border">
      <FooterMark text={site.logo} className="mt-16 md:mt-24" />
      <div className="grid gap-10 px-gutter pt-12 pb-10 md:grid-cols-12 md:items-start md:gap-x-gutter md:pt-16">
        <div className="flex flex-col items-start gap-4 md:col-span-6">
          <p className="text-body font-medium">{brands.text}</p>
          <Button href={brands.cta.href} variant="accent">
            {brands.cta.label}
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
              <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Button>
        </div>
        <nav
          aria-label={footer.label}
          className="grid grid-cols-2 gap-gutter md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10"
        >
          {footer.groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-2">
              <p className="text-small font-medium text-text-muted">{group.title}</p>
              <ul className="flex flex-col">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-body underline-offset-6 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="text-small text-text-muted md:col-span-12">{footer.note}</p>
      </div>
      {/* Mobil: Platz für die Navigations-Pille */}
      <div aria-hidden="true" className="h-16 md:hidden" />
    </footer>
  );
}
