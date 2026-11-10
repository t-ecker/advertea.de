import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { home } from "@/content/home";

const { whyAds } = home;

function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 text-text-muted" aria-hidden="true" fill="none">
      <path d="M12 4v16m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** Sektion 2. Flasche dreht zur Werbefläche (turn-ad). */
export function WhyAds() {
  return (
    <section
      id={whyAds.id}
      data-scene="why"
      className="min-h-dvh scroll-mt-8 px-gutter py-section md:w-1/2"
    >
      <div data-overlap className="flex max-w-prose flex-col gap-stack">
        <Heading level={2}>{whyAds.heading}</Heading>
        <p className="text-lead text-text-muted">{whyAds.body}</p>

        <ol className="flex flex-col gap-3">
          {whyAds.steps.map((step, index) => {
            const isLast = index === whyAds.steps.length - 1;
            return (
              <li key={step} className="flex flex-col items-start gap-3">
                <span
                  className={
                    isLast
                      ? "rounded-pill bg-accent px-4 py-1 text-h3 font-bold text-on-accent"
                      : "text-h3 font-bold"
                  }
                >
                  {step}
                </span>
                {!isLast && <ArrowDown />}
              </li>
            );
          })}
        </ol>

        <ul className="flex flex-col gap-2">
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
      </div>

      <Photo
        image={whyAds.image}
        sizes="(min-width: 48rem) 40vw, 90vw"
        className="max-w-md mt-stack rounded-md"
      />
    </section>
  );
}
