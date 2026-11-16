import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type TextFieldProps = {
  label: string;
  /** Kleiner Hinweis unter dem Feld */
  hint?: string;
} & ComponentPropsWithoutRef<"input">;

export const fieldClass =
  "h-(--field-height) w-full rounded-none border-b border-text bg-transparent text-body " +
  "placeholder:text-text-muted focus-visible:outline-offset-4";

/** Beschriftung über einem Feld. Abstand nach unten so groß wie der Fokusrahmen, damit er sie nicht anschneidet */
export const fieldLabelClass =
  "pb-[calc(var(--focus-offset)+var(--focus-width))] text-small text-text-muted";

/** Formularfeld: Beschriftung oben, Linie unten statt Kasten. */
export function TextField({ label, hint, className, id, name, ...rest }: TextFieldProps) {
  const fieldId = id ?? name;
  return (
    <label htmlFor={fieldId} className={cn("flex flex-col", className)}>
      <span className={fieldLabelClass}>{label}</span>
      <input id={fieldId} name={name} className={fieldClass} {...rest} />
      {hint && <span className="pt-2 text-small text-text-muted">{hint}</span>}
    </label>
  );
}
