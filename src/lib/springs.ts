import { readNumberToken } from "./tokens";

/**
 * Federwerte aus tokens.css für Motion (apple-design: Damping 1.0 = bounce 0).
 * Im Client lesen, z. B. als useState-Initialwert; auf dem Server Standardwerte.
 */
export function readSprings() {
  if (typeof window === "undefined") return { follow: 0.35, ui: 0.3, bounce: 0, press: 0.95 };
  return {
    follow: readNumberToken("--spring-follow-duration", 0.35),
    ui: readNumberToken("--spring-ui-duration", 0.3),
    bounce: readNumberToken("--spring-bounce", 0),
    press: readNumberToken("--cursor-press-scale", 0.95),
  };
}
