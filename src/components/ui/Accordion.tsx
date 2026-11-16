import { PlusIcon } from "./Icons";

type AccordionProps = {
  /** Gruppenname: Es ist immer nur ein Eintrag offen */
  name: string;
  items: readonly { question: string; answer: string }[];
};

/**
 * Akkordeon mit <details>. Funktioniert ohne JavaScript. Ohne Trennlinien: Die Fragen stehen mit
 * Luft untereinander, das Plus zeigt, dass sie sich öffnen.
 */
export function Accordion({ name, items }: AccordionProps) {
  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <details key={item.question} name={name} className="group">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-5 text-h3 font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <PlusIcon className="size-6 transition-[rotate] duration-(--dur-base) ease-out group-open:rotate-45" />
          </summary>
          <p className="max-w-prose pb-6 text-body text-text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
