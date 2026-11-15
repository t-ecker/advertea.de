import type { ReactNode } from "react";
import { Heading, Lines } from "./Heading";

type DemoNoticeProps = {
  heading: readonly string[];
  text: string;
  /** Stichpunkte: was (nicht) passiert ist */
  points?: readonly string[];
  children?: ReactNode;
};

/**
 * Ende der Demos (Checkout, Buchung): Hier bricht der Ablauf ab, mit Hinweis auf das
 * Hochschulprojekt. Bekommt den Fokus, damit Screenreader den Abbruch mitbekommen.
 */
export function DemoNotice({ heading, text, points, children }: DemoNoticeProps) {
  return (
    <div
      role="status"
      tabIndex={-1}
      data-demo-notice
      className="flex flex-col items-start gap-stack border-t border-text pt-8 motion-safe:animate-rise"
    >
      <Heading level={2} size="h1">
        <Lines lines={heading} />
      </Heading>
      <p className="max-w-prose text-lead text-text-muted">{text}</p>
      {points && (
        <ul className="flex w-full max-w-prose flex-col border-b border-border">
          {points.map((point) => (
            <li key={point} className="border-t border-border py-3 text-body">
              {point}
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}
