"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ui } from "@/content/ui";

/**
 * Fängt Fehler beim Rendern einer Seite ab, damit nicht die leere Next-Fehlerseite erscheint.
 * Navigation und Footer bleiben stehen (liegen im Layout). „Nochmal versuchen“ rendert neu.
 */
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section>
      <div className="flex max-w-prose flex-col items-start gap-stack">
        <Heading level={1}>{ui.error.heading}</Heading>
        <p className="text-lead text-text-muted">{ui.error.intro}</p>
        <div className="flex flex-wrap gap-4">
          <Button onClick={reset}>{ui.error.retry}</Button>
          <Button href="/" variant="secondary">
            {ui.backHome}
          </Button>
        </div>
      </div>
    </Section>
  );
}
