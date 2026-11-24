import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Heading";
import {
  ArrowIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  TikTokIcon,
} from "@/components/ui/Icons";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ui } from "@/content/ui";
import { FooterMark } from "./FooterMark";

const { footer } = ui;

const socialIcon = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
  TikTok: TikTokIcon,
} as const;

// Mobil kompakter (kleinere Schrift, 40 px hohe Zeilen), ab md wie bisher
// Kontakt mobil nur als Icon: 40 × 40 px Tippfläche
const iconOnly = "max-md:min-w-10 max-md:justify-center";

const listLink =
  "inline-flex min-h-10 items-center gap-2 text-small underline-offset-6 hover:underline md:min-h-11 md:text-body";

/**
 * Footer auf allen Seiten. Oben der Schriftzug „ADVERTEA“ über die volle Breite. Darunter vier
 * Spalten: Entdecken, Für Marken, Rechtliches und Kontakt (E-Mail, Instagram, LinkedIn). Dann zwei
 * gleich gebaute Wege (Shop und Werben): zweizeilige Zeile mit festem Umbruch, Button darunter.
 * Ganz unten Projekt- und KI-Hinweis.
 * Linie oben und unten, Linien statt Kästen zwischen den Teilen.
 * Mobil kompakt: Linkgruppen in zwei Spalten, Kontakt nur als Icons (E-Mail, Instagram,
 * LinkedIn) neben Rechtliches, die zwei Wege als Zeile mit Titel links und rundem Pfeil-Button rechts.
 * Platz unten für die Navigations-Pille.
 */
export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-y border-border">
      {/* Schriftzug führt zur Startseite */}
      <Link href="/" aria-label={ui.nav.logoLabel} className="block">
        <FooterMark text={site.logo} className="mt-16 md:mt-24" />
      </Link>

      <div className="flex flex-col gap-10 px-gutter pt-10 pb-10 md:gap-16 md:pt-16">
        <div className="grid grid-cols-2 gap-x-gutter gap-y-6 md:gap-y-10 lg:grid-cols-4">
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

          <div className="flex flex-col gap-2">
            <p className="text-small font-medium text-text-muted">{footer.contact.title}</p>
            <ul className="flex items-center gap-x-1 max-md:-ml-2.5 md:flex-col md:items-start md:gap-x-0">
              <li>
                <a href={`mailto:${site.email}`} className={cn(listLink, iconOnly)}>
                  <MailIcon />
                  <span className="max-md:sr-only">{site.email}</span>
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
                      className={cn(listLink, iconOnly)}
                    >
                      <Icon />
                      <span className="max-md:sr-only">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Zwei Wege: Kaufen und Werben, gleich groß */}
        <div className="grid md:grid-cols-2 md:gap-8 md:gap-x-gutter">
          {footer.paths.map((path, i) => (
            <div
              key={path.cta.href}
              className="flex items-center justify-between gap-4 border-t border-text py-4 md:flex-col md:items-start md:justify-start md:gap-6 md:pt-6 md:pb-0"
            >
              <p className="text-h3 font-bold md:text-h2">
                <Lines lines={path.lines} />
              </p>
              <Button
                href={path.cta.href}
                variant={i === 0 ? "primary" : "secondary"}
                aria-label={path.cta.label}
                className="shrink-0 whitespace-nowrap max-md:size-12 max-md:px-0"
              >
                <span className="max-md:hidden">{path.cta.label}</span>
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
