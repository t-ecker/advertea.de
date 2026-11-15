import { PlusIcon } from "./Icons";

type AccordionProps = {
  /** Gruppenname: Es ist immer nur ein Eintrag offen */
  name: string;
  items: readonly { question: string; answer: string }[];
};

/** Akkordeon mit <details> wie das FAQ der Startseite. Funktioniert ohne JavaScript. */
export function Accordion({ name, items }: AccordionProps) {
  return (
    <div className="flex flex-col border-b border-border">
      {items.map((item) => (
        <details key={item.question} name={name} className="group border-t border-border">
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
