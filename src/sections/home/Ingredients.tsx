import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const { ingredients: content } = home;

/** Sektion 4. Flasche dreht zur Nährwerttabelle (turn-nutrition). */
export function Ingredients() {
  return (
    <section
      id={content.id}
      data-scene="ingredients"
      className="min-h-dvh px-gutter py-section md:w-1/2"
    >
      <div data-overlap className="flex max-w-prose flex-col gap-stack">
        <Heading level={2}>{content.heading}</Heading>
        <p className="text-lead text-text-muted">{content.body}</p>

        <div className="flex flex-col gap-3">
          <h3 className="text-small font-medium text-text-muted">{content.ingredientsLabel}</h3>
          <p className="text-h3 font-medium">{content.ingredients.join(", ")}</p>
        </div>

        <dl className="grid grid-cols-3 border-y border-border">
          {content.perBottle.map((item, index) => (
            <div
              key={item.label}
              className={cn("flex flex-col gap-1 py-4", index > 0 && "border-l border-border pl-4")}
            >
              <dt className="text-small text-text-muted">{item.label}</dt>
              <dd className="text-h3 font-bold tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="-mt-4 text-small text-text-muted">{content.perBottleLabel}</p>

        <table className="w-full text-body tabular-nums">
          <caption className="pb-3 text-left text-small font-medium text-text-muted">
            {content.tableLabel}
          </caption>
          <tbody>
            {content.table.map((row) => (
              <tr key={row.label} className="border-b border-border">
                <th
                  scope="row"
                  className={cn(
                    "py-2 text-left font-regular",
                    "indent" in row && "pl-4 text-text-muted",
                  )}
                >
                  {row.label}
                </th>
                <td className="py-2 text-right">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Photo
        image={content.image}
        sizes="(min-width: 48rem) 45vw, 90vw"
        className="mt-stack rounded-md"
      />
    </section>
  );
}
