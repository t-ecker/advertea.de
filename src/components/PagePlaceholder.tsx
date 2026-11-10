import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ui } from "@/content/ui";

type PagePlaceholderProps = {
  heading: string;
  intro: string;
};

/** Vorläufiger Inhalt für Routen ohne Sektionen. Wird mit den echten Sektionen ersetzt. */
export function PagePlaceholder({ heading, intro }: PagePlaceholderProps) {
  return (
    <Section>
      <div className="flex max-w-prose flex-col gap-stack">
        <Heading level={1}>{heading}</Heading>
        <p className="text-lead text-text-muted">{intro}</p>
        <p className="text-small text-text-muted">{ui.placeholderNote}</p>
      </div>
    </Section>
  );
}
