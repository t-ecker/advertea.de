import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Heading";
import { ArrowIcon, InstagramIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { FooterMark } from "./FooterMark";

const { footer } = ui;

const socialIcon = { Instagram: InstagramIcon, LinkedIn: LinkedInIcon } as const;

const listLink =
  "inline-flex min-h-11 items-center gap-2 text-body underline-offset-6 hover:underline";

/**
 * Footer auf allen Seiten. Oben der Schriftzug „ADVERTEA“ über die volle Breite. Darunter vier
 * Spalten: Entdecken, Für Marken, Rechtliches und Kontakt (E-Mail, Instagram, LinkedIn). Dann zwei
 * gleich gebaute Wege (Shop und Werben): zweizeilige Zeile mit festem Umbruch, Button darunter.
 * Ganz unten Projekt- und KI-Hinweis.
 * Linie oben und unten, Linien statt Kästen zwischen den Teilen.
 * Mobil: untereinander bzw. zwei Spalten, Platz unten für die Navigations-Pille.
 */
export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-y border-border">
      <FooterMark text={site.logo} className="mt-16 md:mt-24" />

      <div className="flex flex-col gap-12 px-gutter pt-12 pb-10 md:gap-16 md:pt-16">
        <div className="grid grid-cols-2 gap-x-gutter gap-y-10 md:grid-cols-4">
          <nav aria-label={footer.label} className="contents">
            {footer.groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-2">
                <p className="text-small font-medium text-text-muted">{group.title}</p>
                <ul className="flex flex-col">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={listLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="col-span-2 flex flex-col gap-2 md:col-span-1">
            <p className="text-small font-medium text-text-muted">{footer.contact.title}</p>
            <ul className="flex flex-col">
              <li>
                <a href={`mailto:${site.email}`} className={listLink}>
                  <MailIcon />
                  {site.email}
                </a>
              </li>
              {site.social.map((item) => {
                const Icon = socialIcon[item.label];
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={footer.contact.socialLabel(item.label)}
                      className={listLink}
                    >
                      <Icon />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Zwei Wege: Kaufen und Werben, gleich groß */}
        <div className="grid gap-8 md:grid-cols-2 md:gap-x-gutter">
          {footer.paths.map((path, i) => (
            <div
              key={path.cta.href}
              className="flex flex-col items-start gap-6 border-t border-text pt-6"
            >
              <p className="text-h2 font-bold">
                <Lines lines={path.lines} />
              </p>
              <Button
                href={path.cta.href}
                variant={i === 0 ? "primary" : "secondary"}
                className="whitespace-nowrap"
              >
                {path.cta.label}
                <ArrowIcon />
              </Button>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 text-small text-text-muted md:flex-row md:justify-between md:gap-gutter">
          <p>{footer.note}</p>
          <p>
            {footer.ai.text}{" "}
            <Link
              href={footer.ai.link.href}
              className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {footer.ai.link.label}
            </Link>
          </p>
        </div>
      </div>
      {/* Mobil: Platz für die Navigations-Pille */}
      <div
        aria-hidden="true"
        className="h-[calc(var(--spacing)*16+env(safe-area-inset-bottom,0px))] md:hidden"
      />
    </footer>
  );
}
