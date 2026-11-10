import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { home } from "@/content/home";

const { faq } = home;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/** Sektion 6. Akkordeon mit <details>, funktioniert ohne JavaScript. */
export function Faq() {
  return (
    <Section id={faq.id} data-scene="faq">
      <div className="grid gap-stack md:grid-cols-[1fr_2fr]">
        <Heading level={2}>{faq.heading}</Heading>
        <div className="flex flex-col border-b border-border">
          {faq.items.map((item) => (
            <details key={item.question} name="faq" className="group border-t border-border">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-5 text-h3 font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  className="size-6 shrink-0 transition-[rotate] duration-(--dur-base) ease-out group-open:rotate-45"
                  aria-hidden="true"
                  fill="none"
                >
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.75" />
                </svg>
              </summary>
              <p className="max-w-prose pb-6 text-body text-text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </Section>
  );
}
