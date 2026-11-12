"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { flavors } from "@/content/flavors";
import { game } from "@/content/game";
import { readToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BAD_SIZE, BOTTLE_SIZE, ITEM_SCALE, bakeBad, bakeBottle, type BadKind } from "./items";
import { CRATE, PALETTE, RUNNER, spriteWidth, type Sprite } from "./sprites";

/** Spielfeld in Pixeln (Pixelart), per CSS ganzzahlig hochskaliert */
const W = 240;
const H = 120;
/** Oberkante des Bodens */
const GROUND = 108;

/**
 * Spielmechanik (kein Design-Token): Fallgeschwindigkeit in Pixel/s, steigt pro Sekunde Spielzeit;
 * Abstand zwischen zwei Objekten in s, sinkt; Anteil der Gegner, steigt.
 */
const TUNING = {
  fallStart: 30,
  fallGain: 1.8,
  fallMax: 145,
  spawnStart: 1,
  spawnMin: 0.3,
  spawnGain: 0.014,
  badStart: 0.2,
  badMax: 0.42,
  badRamp: 90,
  keySpeed: 140,
  follow: 16,
  cloudSpeed: 3,
  stepEvery: 0.12,
  sparkle: 0.3,
} as const;

/** Höchstens so viel Bildschirmhöhe nimmt das Spielfeld ein */
const MAX_VIEWPORT_SHARE = 0.62;
/** Seitlicher Rand der Trefferfläche der Figur (Spielfeld-Pixel), die Arme zählen nicht ganz */
const PLAYER_INSET = 1;
const BEST_KEY = "advertea-game-best";

type Kind = { type: "bottle"; flavor: number } | { type: BadKind };
type Item = { kind: Kind; x: number; y: number; speed: number };
type Phase = "idle" | "playing" | "over";

const BAD: readonly BadKind[] = ["soda", "energy", "latte"];

const sizeOf = (kind: Kind) => {
  const size = kind.type === "bottle" ? BOTTLE_SIZE : BAD_SIZE[kind.type];
  return { w: size.w * ITEM_SCALE, h: size.h * ITEM_SCALE };
};

/** Pixel-Sprite einmal in ein kleines Canvas zeichnen, danach nur noch drawImage */
function bake(sprite: Sprite, colors: Partial<Record<string, string>>): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = spriteWidth(sprite);
  canvas.height = sprite.length;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  sprite.forEach((row, y) => {
    [...row].forEach((key, x) => {
      const color = colors[key];
      if (key === "." || !color) return;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    });
  });
  return canvas;
}

/** Wiederholbarer Zufall für die Stadt im Hintergrund */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function readBest(): number {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? "0", 10) || 0;
  } catch {
    return 0;
  }
}

function writeBest(value: number) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Ohne Speicher (privates Fenster) gilt der Rekord nur bis zum Neuladen
  }
}

/**
 * Mini-Game unter dem Footer: Advertea-Flaschen fallen vom Himmel, eine Figur fängt sie mit der
 * Mehrweg-Kiste. Wer einen Gegner fängt (Limo, Energy-Drink, Eis-Latte), verliert. Es wird
 * laufend schneller. Steuerung mit Maus (Figur folgt dem Zeiger) oder Pfeiltasten.
 * Spielfeld 240 × 120 Pixel, ganzzahlig hochskaliert. Das Canvas zeichnet in voller
 * Bildschirmauflösung: Hintergrund und Figur als scharfe Pixelart, die Flaschen (echte Renders)
 * und Gegner glatt. Läuft nur, solange das Spielfeld im Bild ist. Reduced Motion: Wolken stehen, kein Funkeln, das Spiel selbst bleibt.
 */
export function CatchGame() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  // Nur im Browser geladen (dynamic, ssr: false), localStorage ist also da
  const [best, setBest] = useState(readBest);
  const [lostTo, setLostTo] = useState<BadKind>("soda");
  const [newBest, setNewBest] = useState(false);
  const [scale, setScale] = useState(0);

  // Spielzustand außerhalb von React (60 Bilder pro Sekunde)
  const sim = useRef({
    phase: "idle" as Phase,
    items: [] as Item[],
    sparkles: [] as { x: number; y: number; t: number }[],
    x: (W - 16) / 2,
    target: (W - 16) / 2,
    keys: { left: false, right: false },
    elapsed: 0,
    nextSpawn: 0,
    score: 0,
    step: 0,
    stepTimer: 0,
    clouds: 0,
  });

  const scaleRef = useRef(0);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Canvas in Bildschirmauflösung: Spielfeld-Pixel × Skalierung × Pixeldichte
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !scale) return;
    scaleRef.current = scale * Math.min(window.devicePixelRatio, 2);
    canvas.width = W * scaleRef.current;
    canvas.height = H * scaleRef.current;
    redraw.current();
  }, [scale]);

  // Ganzzahlige Skalierung nach Breite und Bildschirmhöhe
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const byWidth = el.clientWidth / W;
      const byHeight = (window.innerHeight * MAX_VIEWPORT_SHARE) / H;
      setScale(Math.max(1, Math.floor(Math.min(byWidth, byHeight))));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const finish = useCallback((kind: BadKind) => {
    const s = sim.current;
    s.phase = "over";
    setPhase("over");
    setLostTo(kind);
    const previous = readBest();
    const record = s.score > previous;
    setNewBest(record);
    if (record) {
      writeBest(s.score);
      setBest(s.score);
    }
  }, []);

  // Szene, Sprites und Spielschleife
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const colors: Record<string, string> = {};
    for (const [key, token] of Object.entries(PALETTE)) colors[key] = readToken(token);

    const bottles: (HTMLCanvasElement | null)[] = flavors.map(() => null);
    flavors.forEach((flavor, i) => {
      void bakeBottle(flavor.slug).then((img) => {
        bottles[i] = img;
      });
    });
    const bad = bakeBad();
    const crate = bake(CRATE, colors);
    const runner = RUNNER.map((frame) => bake(frame, colors));
    const playerHeight = CRATE.length + (RUNNER[0]?.length ?? 0);
    const crateTop = GROUND - playerHeight;

    // Hintergrund einmal vorzeichnen: Himmel mit Sonne, dann Stadt und Boden (Wolken dazwischen)
    const layer = () => {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      return c;
    };
    const sky = layer();
    const city = layer();
    const skyCtx = sky.getContext("2d");
    const cityCtx = city.getContext("2d");
    if (!skyCtx || !cityCtx) return;

    const bands = ["--game-sky-1", "--game-sky-2", "--game-sky-3", "--game-sky-4"] as const;
    const bandHeight = GROUND / bands.length;
    bands.forEach((token, i) => {
      skyCtx.fillStyle = readToken(token);
      skyCtx.fillRect(0, Math.floor(i * bandHeight), W, Math.ceil(bandHeight));
      // Pixel-Raster als weicher Übergang zum nächsten Streifen
      const next = bands[i + 1];
      if (!next) return;
      skyCtx.fillStyle = readToken(next);
      const y = Math.floor((i + 1) * bandHeight);
      for (let x = 0; x < W; x += 2) {
        skyCtx.fillRect(x, y - 2, 1, 1);
        skyCtx.fillRect(x + 1, y - 1, 1, 1);
        skyCtx.fillRect(x, y - 1, 1, 1);
      }
    });
    skyCtx.fillStyle = readToken("--game-sun");
    const sun = { x: 196, y: 20, r: 8 };
    for (let dy = -sun.r; dy <= sun.r; dy++) {
      const half = Math.floor(Math.sqrt(sun.r * sun.r - dy * dy));
      skyCtx.fillRect(sun.x - half, sun.y + dy, half * 2 + 1, 1);
    }

    const random = seeded(7);
    const skyline = (token: `--game-${string}`, min: number, max: number, windows: boolean) => {
      let x = -4;
      while (x < W) {
        const w = 10 + Math.floor(random() * 14);
        const h = min + Math.floor(random() * (max - min));
        cityCtx.fillStyle = readToken(token);
        cityCtx.fillRect(x, GROUND - h, w, h);
        if (windows) {
          cityCtx.fillStyle = readToken("--game-window");
          for (let wy = GROUND - h + 3; wy < GROUND - 3; wy += 4) {
            for (let wx = x + 2; wx < x + w - 2; wx += 3) {
              if (random() > 0.55) cityCtx.fillRect(wx, wy, 1, 2);
            }
          }
        }
        x += w + Math.floor(random() * 3);
      }
    };
    skyline("--game-city-far", 18, 40, false);
    skyline("--game-city-near", 8, 24, true);
    cityCtx.fillStyle = readToken("--game-ground");
    cityCtx.fillRect(0, GROUND, W, H - GROUND);
    cityCtx.fillStyle = readToken("--game-grass");
    cityCtx.fillRect(0, GROUND, W, 3);
    cityCtx.fillStyle = readToken("--game-grass-dark");
    for (let x = 0; x < W; x += 5 + Math.floor(random() * 6)) cityCtx.fillRect(x, GROUND - 1, 1, 1);

    const cloudColor = readToken("--game-cloud");
    const CLOUDS = [
      { x: 14, y: 14, w: 24 },
      { x: 92, y: 28, w: 16 },
      { x: 150, y: 9, w: 26 },
      { x: 220, y: 36, w: 18 },
    ];
    const drawCloud = (x: number, y: number, w: number) => {
      ctx.fillStyle = cloudColor;
      ctx.fillRect(x, y + 3, w, 3);
      ctx.fillRect(x + 3, y + 1, w - 8, 2);
      ctx.fillRect(x + 7, y, w - 16, 1);
    };
    const shine = readToken("--game-shine");

    const draw = () => {
      const s = sim.current;
      const k = scaleRef.current;
      if (!k) return;
      ctx.setTransform(k, 0, 0, k, 0, 0);
      // Pixelart scharf hochskalieren, Flaschen und Gegner glatt
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sky, 0, 0);
      const span = W + 40;
      for (const cloud of CLOUDS) {
        const x = ((((cloud.x + s.clouds) % span) + span) % span) - 40;
        drawCloud(Math.round(x), cloud.y, cloud.w);
      }
      ctx.drawImage(city, 0, 0);
      // Fallende Dinge vor der Stadt, aber hinter Boden und Figur
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      for (const item of s.items) {
        const img = item.kind.type === "bottle" ? bottles[item.kind.flavor] : bad[item.kind.type];
        const size = sizeOf(item.kind);
        if (img) ctx.drawImage(img, item.x, item.y, size.w, size.h);
      }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(city, 0, GROUND, W, H - GROUND, 0, GROUND, W, H - GROUND);
      const px = Math.round(s.x);
      ctx.drawImage(crate, px, crateTop);
      const body = runner[s.step % runner.length];
      if (body) ctx.drawImage(body, px, crateTop + CRATE.length);
      ctx.fillStyle = shine;
      for (const sp of s.sparkles) {
        const r = 1 + Math.round((sp.t / TUNING.sparkle) * 3);
        ctx.fillRect(sp.x - r, sp.y, 1, 1);
        ctx.fillRect(sp.x + r, sp.y, 1, 1);
        ctx.fillRect(sp.x, sp.y - r, 1, 1);
      }
    };

    const fallSpeed = (t: number) =>
      Math.min(TUNING.fallStart + TUNING.fallGain * t, TUNING.fallMax);
    const spawnGap = (t: number) =>
      Math.max(TUNING.spawnStart - TUNING.spawnGain * t, TUNING.spawnMin);
    const badChance = (t: number) =>
      TUNING.badStart + (TUNING.badMax - TUNING.badStart) * Math.min(t / TUNING.badRamp, 1);

    const spawn = () => {
      const s = sim.current;
      const kind: Kind =
        Math.random() < badChance(s.elapsed)
          ? { type: BAD[Math.floor(Math.random() * BAD.length)] ?? "soda" }
          : { type: "bottle", flavor: Math.floor(Math.random() * bottles.length) };
      const size = sizeOf(kind);
      s.items.push({
        kind,
        x: 2 + Math.random() * (W - size.w - 4),
        y: -size.h,
        speed: fallSpeed(s.elapsed) * (0.9 + Math.random() * 0.2),
      });
    };

    const update = (dt: number) => {
      const s = sim.current;
      if (!reducedRef.current) s.clouds += TUNING.cloudSpeed * dt;
      s.sparkles = s.sparkles.filter((sp) => (sp.t += dt) < TUNING.sparkle);
      if (s.phase !== "playing") return;

      s.elapsed += dt;
      const dir = (s.keys.right ? 1 : 0) - (s.keys.left ? 1 : 0);
      if (dir !== 0) s.target += dir * TUNING.keySpeed * dt;
      s.target = Math.min(Math.max(s.target, 0), W - spriteWidth(CRATE));
      const before = s.x;
      s.x += (s.target - s.x) * Math.min(1, TUNING.follow * dt);
      if (Math.abs(s.x - before) > 0.2) {
        s.stepTimer += dt;
        if (s.stepTimer > TUNING.stepEvery) {
          s.stepTimer = 0;
          s.step++;
        }
      } else {
        s.step = 0;
      }

      s.nextSpawn -= dt;
      if (s.nextSpawn <= 0) {
        spawn();
        s.nextSpawn = spawnGap(s.elapsed) * (0.7 + Math.random() * 0.6);
      }

      // Gefangen, sobald sich Objekt und Figur (Kiste plus Körper) irgendwo überlappen
      const left = s.x + PLAYER_INSET;
      const right = s.x + spriteWidth(CRATE) - PLAYER_INSET;
      const kept: Item[] = [];
      for (const item of s.items) {
        item.y += item.speed * dt;
        const size = sizeOf(item.kind);
        const hit =
          item.x < right && item.x + size.w > left && item.y + size.h > crateTop && item.y < GROUND;
        if (hit) {
          if (item.kind.type === "bottle") {
            s.score++;
            setScore(s.score);
            if (!reducedRef.current)
              s.sparkles.push({ x: Math.round(item.x + size.w / 2), y: crateTop - 3, t: 0 });
            continue;
          }
          finish(item.kind.type);
          return;
        }
        if (item.y < GROUND) kept.push(item);
      }
      s.items = kept;
    };

    let raf = 0;
    let last = 0;
    let visible = false;
    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      update(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };
    const run = (on: boolean) => {
      if (on === visible) return;
      visible = on;
      cancelAnimationFrame(raf);
      last = 0;
      if (on) raf = requestAnimationFrame(frame);
    };
    redraw.current = draw;
    draw();

    // Nur rechnen, solange das Spielfeld im Bild und der Tab sichtbar ist (pausiert sonst)
    let inView = false;
    const sync = () => run(inView && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(raf);
    };
  }, [finish]);

  const start = () => {
    const s = sim.current;
    s.items = [];
    s.sparkles = [];
    s.elapsed = 0;
    s.nextSpawn = 0.4;
    s.score = 0;
    s.phase = "playing";
    setScore(0);
    setNewBest(false);
    setPhase("playing");
    wrap.current?.focus({ preventScroll: true });
  };

  const onPointerMove = (event: PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    sim.current.target = ((event.clientX - rect.left) / rect.width) * W - spriteWidth(CRATE) / 2;
  };

  const setKey = (event: KeyboardEvent, down: boolean) => {
    const keys = sim.current.keys;
    if (event.key === "ArrowLeft") keys.left = down;
    else if (event.key === "ArrowRight") keys.right = down;
    else return;
    if (phase === "playing") event.preventDefault();
  };

  const size = scale ? { width: W * scale, height: H * scale } : undefined;

  return (
    <div
      ref={wrap}
      tabIndex={-1}
      onKeyDown={(event) => setKey(event, true)}
      onKeyUp={(event) => setKey(event, false)}
      className="w-full outline-none"
    >
      <div
        className="relative mx-auto overflow-hidden rounded-lg"
        style={size}
        onPointerMove={onPointerMove}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={game.canvasLabel}
          className="block size-full"
        />

        {phase === "playing" && (
          <p className="pointer-events-none absolute top-3 left-4 rounded-pill bg-bg px-3 py-1 text-body font-bold tabular-nums">
            {game.score(score)}
          </p>
        )}

        {phase !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bg/70 text-center">
            {phase === "over" ? (
              <>
                <p className="text-body text-text-muted">{game.gameOver[lostTo]}</p>
                <p className="font-display text-h2 font-bold tabular-nums" aria-live="polite">
                  {game.score(score)}
                </p>
                {(newBest || best > 0) && (
                  <p className="text-small text-text-muted">
                    {newBest ? game.newBest : game.best(best)}
                  </p>
                )}
                <Button onClick={start}>{game.restart}</Button>
              </>
            ) : (
              <>
                <Button onClick={start}>{game.start}</Button>
                <p className="text-small text-text-muted">
                  {game.controls}
                  {best > 0 && ` · ${game.best(best)}`}
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
