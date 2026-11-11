import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { home } from "@/content/home";
import { SceneText } from "./SceneText";

const { whyAds } = home;

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 shrink-0 text-text-muted"
      aria-hidden="true"
      fill="none"
    >
      <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** Sektion 2. Flasche richtet sich auf und dreht zur Werbefläche (turn-ad). */
export function WhyAds() {
  return (
    <SceneText id={whyAds.id} scene="why" image={whyAds.image}>
      <Heading level={2}>{whyAds.heading}</Heading>
      <p className="text-lead text-text-muted">{whyAds.body}</p>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-lead font-bold">
        {whyAds.steps.map((step, index) => {
          const isLast = index === whyAds.steps.length - 1;
          return (
            <li key={step} className="flex items-center gap-3">
              <span className={isLast ? "rounded-pill bg-accent px-3 text-on-accent" : undefined}>
                {step}
              </span>
              {!isLast && <Arrow />}
            </li>
          );
        })}
      </ol>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {whyAds.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-body font-medium underline decoration-border underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </SceneText>
  );
}
