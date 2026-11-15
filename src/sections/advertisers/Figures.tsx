import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Stat } from "@/components/ui/Stat";
import { advertisers } from "@/content/advertisers";

const { figures } = advertisers;

/** Kennzahlen vorne (docs/design.md → Werbekunden-Bereich): das Modell in vier Zahlen. */
export function Figures() {
  return (
    <Section flush className="pb-section">
      <h2 className="sr-only">{figures.heading}</h2>
      <Reveal>
        <dl className="grid grid-cols-2 gap-x-gutter gap-y-10 lg:grid-cols-4">
          {figures.items.map((item) => (
            <Stat key={item.label} value={item.value} label={item.label} />
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
