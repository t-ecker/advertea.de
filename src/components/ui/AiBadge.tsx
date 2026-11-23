import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";

/**
 * KI-Kennzeichnung auf einem Foto (EU AI Act Art. 50 Abs. 4): kleine Pille oben links mit
 * „Kein Foto. KI.“, beim Hover darunter der volle Satz mit dem Tool. Für Screenreader steht die
 * Kennzeichnung im Alt-Text (Photo), deshalb ist das Badge aria-hidden.
 * Bewegung: nur opacity und transform, Reduced Motion ohne Verschieben.
 */
export function AiBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "group/ai absolute top-3 left-3 z-10 flex flex-col items-start gap-1",
        className,
      )}
    >
      <span className="rounded-pill bg-text/75 px-3 py-1 text-small font-medium whitespace-nowrap text-on-photo backdrop-blur-sm">
        {ui.ai.badge}
      </span>
      <span className="pointer-events-none max-w-(--ai-detail-width) rounded-sm bg-text/75 px-3 py-1.5 text-small text-on-photo opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-(--dur-fast) ease-out group-hover/ai:opacity-100 motion-safe:-translate-y-1 motion-safe:group-hover/ai:translate-y-0">
        {ui.ai.detail}
      </span>
    </span>
  );
}
