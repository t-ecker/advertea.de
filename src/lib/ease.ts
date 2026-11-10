import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { readToken } from "./tokens";

gsap.registerPlugin(CustomEase);

/**
 * Macht aus einem Easing-Token (cubic-bezier in tokens.css) eine GSAP-Ease.
 * So nutzen GSAP und CSS dieselben Kurven. Ohne gültigen Token: "none".
 */
export function easeFromToken(name: `--${string}`): string {
  const match = readToken(name).match(/cubic-bezier\(([^)]+)\)/);
  const values = match?.[1]?.split(",").map((v) => Number.parseFloat(v));
  if (!values || values.length !== 4 || values.some((v) => !Number.isFinite(v))) return "none";
  const [x1, y1, x2, y2] = values;
  const id = `token${name}`;
  return CustomEase.get(id) ? id : (CustomEase.create(id, `M0,0 C${x1},${y1} ${x2},${y2} 1,1`), id);
}
