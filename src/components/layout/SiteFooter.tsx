import Link from "next/link";
import { site } from "@/content/site";
import { ui } from "@/content/ui";

const { footer } = ui;

/**
 * Footer auf allen Seiten. Macht die Seiten erreichbar, die nicht in der Navigation stehen
 * (Warum Werbung, Impressum, Datenschutz). Mobil Platz unten für die Navigations-Pille.
 * TODO: Social Media, sobald es Accounts gibt (docs/aufbau.md → Footer).
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-border px-gutter pt-12 pb-28 md:pb-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <p className="text-body font-bold tracking-wide">{site.logo}</p>
        <nav aria-label={footer.label}>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {footer.links.map((link) => (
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
        </nav>
      </div>
      <p className="mt-8 text-small text-text-muted">{footer.note}</p>
    </footer>
  );
}
