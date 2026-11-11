import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { home } from "@/content/home";
import { SceneText } from "./SceneText";

const { coldBrew } = home;

/** Sektion 4. Flasche dreht zur Rückseite mit dem Etikett (turn-nutrition). */
export function ColdBrew() {
  return (
    <SceneText id={coldBrew.id} scene="cold-brew" image={coldBrew.image}>
      <Heading level={2}>{coldBrew.heading}</Heading>
      <p className="text-lead text-text-muted">{coldBrew.body}</p>
      <dl className="flex flex-col">
        {coldBrew.points.map((point) => (
          <div key={point.title} className="flex flex-col gap-1 border-t border-border py-3">
            <dt className="text-body font-bold">{point.title}</dt>
            <dd className="text-body text-text-muted">{point.text}</dd>
          </div>
        ))}
      </dl>
      <Link
        href={coldBrew.link.href}
        className="self-start text-body font-medium underline decoration-border underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
      >
        {coldBrew.link.label}
      </Link>
    </SceneText>
  );
}
