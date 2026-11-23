import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";

/**
 * KI-Kennzeichnung auf einem Foto (EU AI Act Art. 50 Abs. 4): kleiner Chip unten rechts mit
 * „KI-Bild“, beim Hover darüber der volle Satz. Klein genug für kleine Bilder (Insta-Posts).
 * Für Screenreader steht die Kennzeichnung im Alt-Text (Photo), deshalb ist das Badge aria-hidden.
 * Bewegung: nur opacity und transform, Reduced Motion ohne Verschieben.
 */
export function AiBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-ai-badge=""
      className={cn(
        "group/ai absolute right-2 bottom-2 z-10 flex flex-col-reverse items-end gap-1",
        className,
      )}
    >
      <span className="rounded-pill bg-text/60 px-2 py-0.5 text-micro font-medium whitespace-nowrap text-on-photo backdrop-blur-sm">
        {ui.ai.badge}
      </span>
      <span className="pointer-events-none w-max max-w-(--ai-detail-width) rounded-sm bg-text/75 px-2 py-1 text-micro text-on-photo opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-(--dur-fast) ease-out group-hover/ai:opacity-100 motion-safe:translate-y-1 motion-safe:group-hover/ai:translate-y-0">
        {ui.ai.detail}
      </span>
    </span>
  );
}
