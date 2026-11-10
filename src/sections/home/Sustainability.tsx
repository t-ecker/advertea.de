import { Heading } from "@/components/ui/Heading";
import { home } from "@/content/home";
import { SceneText } from "./SceneText";

const { sustainability: content } = home;

/** Sektion 5. Kamera fährt auf das Bio-Siegel (zoom-seal). */
export function Sustainability() {
  return (
    <SceneText id={content.id} scene="sustainability" image={content.image} hold>
      <Heading level={2}>{content.heading}</Heading>
      <p className="text-lead text-text-muted">{content.body}</p>
      <dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
        {content.points.map((point) => (
          <div key={point.title} className="flex flex-col gap-1 border-t border-border py-3">
            <dt className="text-body font-bold">{point.title}</dt>
            <dd className="text-body text-text-muted">{point.text}</dd>
          </div>
        ))}
      </dl>
    </SceneText>
  );
}
