import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { home } from "@/content/home";

const { sustainability: content } = home;

/** Sektion 5. Kamera fährt auf das Bio-Siegel (zoom-seal). */
export function Sustainability() {
  return (
    <section
      id={content.id}
      data-scene="sustainability"
      className="min-h-dvh px-gutter py-section md:w-1/2"
    >
      <div data-overlap className="flex max-w-prose flex-col gap-stack">
        <Heading level={2}>{content.heading}</Heading>
        <p className="text-lead text-text-muted">{content.body}</p>

        <dl className="flex flex-col">
          {content.points.map((point) => (
            <div key={point.title} className="flex flex-col gap-1 border-t border-border py-5">
              <dt className="text-h3 font-bold">{point.title}</dt>
              <dd className="text-body text-text-muted">{point.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Photo
        image={content.image}
        sizes="(min-width: 48rem) 45vw, 90vw"
        className="mt-stack rounded-md"
      />
    </section>
  );
}
