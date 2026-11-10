import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ui } from "@/content/ui";

export const metadata: Metadata = { title: ui.notFound.title };

export default function NotFound() {
  return (
    <Section>
      <div className="flex max-w-prose flex-col items-start gap-stack">
        <Heading level={1}>{ui.notFound.heading}</Heading>
        <p className="text-lead text-text-muted">{ui.notFound.intro}</p>
        <Button href="/">{ui.backHome}</Button>
      </div>
    </Section>
  );
}
