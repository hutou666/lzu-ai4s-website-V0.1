"use client";

import { useEffect, useRef } from "react";
import { ENTRY_DURATION, type EntryPhase } from "./heroIntroConfig";

const TAU = Math.PI * 2;
const bound = (value: number) => Math.max(0, Math.min(1, value));
function ramp(a: number, b: number, t: number) {
  const v = bound((t - a) / (b - a));
  return v * v * (3 - 2 * v);
}
function noise(n: number) {
  const value = Math.sin(n * 127.1 + 17.3) * 43758.5453;
  return value - Math.floor(value);
}
type Point = { x: number; y: number };
type Glyph = Point & {
  origin: number;
  delay: number;
  bend: number;
  nav: boolean;
  size: number;
};

// Sample the rendered font at its actual size and baseline. The final text stays selectable HTML.
function sampleLetters(hero: HTMLElement, frame: DOMRect, nodeCount: number) {
  const lines = Array.from(
    hero.querySelectorAll<HTMLElement>("[data-glyph-line]"),
  );
  const wordmark = document.querySelector<HTMLElement>("[data-brand-wordmark]");
  if (wordmark) lines.push(wordmark);
  const mask = document.createElement("canvas");
  const pen = mask.getContext("2d", { willReadFrequently: true });
  const targets: Glyph[] = [];
  if (!pen) return targets;
  for (const line of lines) {
    const nav = line === wordmark;
    const box = line.getBoundingClientRect();
    if (!box.width || !box.height) continue;
    const style = getComputedStyle(line);
    const text = line.textContent ?? "";
    mask.width = Math.ceil(box.width) + 4;
    mask.height = Math.ceil(box.height) + 4;
    pen.font = style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
    pen.letterSpacing =
      style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
    const metrics = pen.measureText(text);
    const size = parseFloat(style.fontSize);
    const ascent = metrics.fontBoundingBoxAscent ?? size * 0.86;
    const descent = metrics.fontBoundingBoxDescent ?? size * 0.16;
    pen.fillText(text, 2, (box.height - ascent - descent) / 2 + ascent + 2);
    const pixels = pen.getImageData(0, 0, mask.width, mask.height).data;
    const step = nav ? 1.6 : Math.max(2.1, size / 23);
    for (let y = 1; y < mask.height; y += step)
      for (let x = 1; x < mask.width; x += step) {
        if (pixels[(Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3] < 100)
          continue;
        const seed = targets.length + 1;
        targets.push({
          x: box.left - frame.left + x - 2,
          y: box.top - frame.top + y - 2,
          origin: Math.floor(noise(seed) * nodeCount),
          delay: 0.06 * noise(seed + 30) + (0.045 * x) / mask.width,
          bend: (noise(seed + 400) - 0.5) * 0.36,
          nav,
          size: step * 0.8,
        });
      }
  }
  return targets;
}

// A twisted toroidal surface supplies both the resting mesh and the particles' launch points.
function makeSurface(columns: number, rows: number) {
  return Array.from({ length: columns * rows }, (_, i) => {
    const u = (Math.floor(i / rows) * TAU) / columns,
      v = ((i % rows) * TAU) / rows;
    const twist = v + u * 2,
      radius = 1 + 0.19 * Math.cos(twist) + 0.09 * Math.sin(3 * u);
    return {
      x: Math.cos(u) * radius,
      y: Math.sin(u) * radius,
      z: 0.23 * Math.sin(twist) + 0.16 * Math.sin(2 * u + 0.6),
    };
  });
}

export function NeuralField({
  phase,
  started,
}: {
  phase: EntryPhase;
  started: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const small = hero.clientWidth < 700;
    const columns = small ? 64 : 92,
      rows = small ? 12 : 16;
    const model = makeSurface(columns, rows);
    const projected = model.map(() => ({ x: 0, y: 0, z: 0 }));
    const dust = Array.from({ length: small ? 65 : 145 }, (_, i) => ({
      x: noise(i + 1),
      y: noise(i + 501),
      weight: noise(i + 31),
    }));
    let width = 0,
      height = 0,
      targets: Glyph[] = [];
    let landingX = 0, landingY = 0, landingSize = 0;
    let fieldLeft = 0, fieldTop = 0, fieldBottom = 0;
    let frame = 0,
      last = -1000,
      visible = true,
      lastStage = "";
    let pointerX = 0,
      pointerY = 0,
      driftX = 0,
      driftY = 0;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const quiet = () =>
      media.matches ||
      document.documentElement.hasAttribute("data-pause-field");

    function paint(now: number) {
      if (!canvas || !hero || !ctx || !width || !height) return;
      const running = phase === "running";
      const t = running ? bound((now - started) / ENTRY_DURATION) : 0;
      const stage =
        phase === "home"
          ? "home"
          : !running
            ? "ready"
            : t < 0.2
              ? "input"
              : t < 0.46
                ? "signal"
                : t < 0.845
                  ? "letters"
                  : "handoff";
      if (stage !== lastStage) {
        hero.dataset.scene = stage;
        lastStage = stage;
      }
      ctx.clearRect(0, 0, width, height);
      const still = quiet();
      const time = still ? 0 : now * 0.00022;
      driftX += (pointerX - driftX) * 0.065;
      driftY += (pointerY - driftY) * 0.065;
      const landing = phase === "home" ? 1 : ramp(0.43, 0.95, t);
      const surge = Math.sin(ramp(0.025, 0.66, t) * Math.PI);
      const cx = width * 0.5 * (1 - landing) + landingX * landing;
      const cy = height * 0.43 * (1 - landing) + landingY * landing;
      const sourceSize = Math.min(width * (width <= 740 ? 0.61 : 0.4), height * 0.62);
      const size = sourceSize * (1 - landing + surge * 0.34) + landingSize * landing;
      const yaw =
        0.12 * Math.sin(time * 0.55) +
        0.48 * surge +
        (still ? 0 : driftX * 0.07);
      const tilt =
        1.08 +
        0.12 * Math.cos(time * 0.65) +
        0.2 * surge +
        (still ? 0 : driftY * 0.045);
      const roll = -0.32 + 0.07 * Math.sin(time * 0.67) + 0.38 * surge;
      const ca = Math.cos(yaw),
        sa = Math.sin(yaw),
        ct = Math.cos(tilt),
        st = Math.sin(tilt),
        cr = Math.cos(roll),
        sr = Math.sin(roll);
      ctx.fillStyle = "#9fb2c1";
      for (const star of dust) {
        ctx.globalAlpha = 0.11 + 0.4 * star.weight;
        const x = fieldLeft * landing + star.x * (width - fieldLeft * landing);
        const y = star.y * height * (1 - landing) + (fieldTop + star.y * (fieldBottom - fieldTop)) * landing;
        ctx.fillRect(x + (still ? 0 : driftX * star.weight * 5), y, star.weight > 0.94 ? 2 : 1, 1);
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < model.length; i++) {
        const m = model[i],
          p = projected[i];
        const x = m.x * ca - m.y * sa,
          y = m.x * sa + m.y * ca;
        const yp = y * ct - m.z * st,
          z = y * st + m.z * ct;
        const lens = 3.6 / (3.6 - z * 0.36);
        p.x = cx + (x * cr - yp * sr) * size * lens;
        p.y = cy + (x * sr + yp * cr) * size * lens;
        p.z = z;
      }
      // Batch the wireframe by depth. The nearer strands carry more light.
      const contours = Array.from({ length: 4 }, () => new Path2D());
      const ribs = new Path2D();
      for (let c = 0; c < columns; c++)
        for (let r = 0; r < rows; r++) {
          const p = projected[c * rows + r],
            q = projected[((c + 1) % columns) * rows + r];
          const depth = Math.min(
            3,
            Math.max(0, Math.floor((p.z + 1.25) * 1.62)),
          );
          contours[depth].moveTo(p.x, p.y);
          contours[depth].lineTo(q.x, q.y);
          if (c % 2 === 0) {
            const n = projected[c * rows + ((r + 1) % rows)];
            ribs.moveTo(p.x, p.y);
            ribs.lineTo(n.x, n.y);
          }
        }
      const attenuation = 1 - 0.42 * landing;
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = "rgba(168,198,213," + 0.17 * attenuation + ")";
      ctx.stroke(ribs);
      contours.forEach((path, i) => {
        ctx.lineWidth = i === 3 ? 1.05 : 0.75;
        ctx.strokeStyle =
          "rgba(204,226,235," + (0.12 + i * 0.135) * attenuation + ")";
        ctx.stroke(path);
      });

      // Staggered pulses traverse the actual edges of the mesh.
      const signal = ramp(0.045, 0.24, t) * (1 - ramp(0.51, 0.83, t));
      const pulses = small ? 10 : 17;
      for (let k = 0; k < pulses; k++) {
        const row = (k * 7) % rows;
        const travel =
          (noise(k + 5) + time * 0.032 + t * (1.4 + (k % 3) * 0.19)) % 1;
        const pos = travel * columns,
          index = Math.floor(pos),
          f = pos - index;
        const p = projected[index * rows + row],
          q = projected[((index + 1) % columns) * rows + row];
        const x = p.x + (q.x - p.x) * f,
          y = p.y + (q.y - p.y) * f;
        const path = new Path2D();
        path.moveTo(x, y);
        for (let j = 0; j < (signal > 0.1 ? 6 : 3); j++) {
          const n = projected[((index - j + columns) % columns) * rows + row];
          path.lineTo(n.x, n.y);
        }
        ctx.lineWidth = 1.15 + signal;
        ctx.strokeStyle = "rgba(170,218,240," + (0.38 + signal * 0.48) + ")";
        ctx.stroke(path);
        ctx.fillStyle = "#ddf6ff";
        ctx.beginPath();
        ctx.arc(x, y, 1.25 + signal * 1.15, 0, TAU);
        ctx.fill();
      }
      // The central input fires into junctions, then each junction fans out into surface nodes.
      if (running && t > 0.025 && t < 0.6) {
        const branches = small ? 8 : 15;
        const emitter = { x: width * 0.5, y: height * 0.43 };
        const fade = 1 - ramp(0.37, 0.6, t);
        for (let i = 0; i < branches; i++) {
          const c = Math.floor((i * columns) / branches);
          const end = projected[c * rows + (i % rows)];
          const junction = {
            x: emitter.x + (end.x - emitter.x) * 0.52,
            y:
              emitter.y +
              (end.y - emitter.y) * 0.52 +
              Math.sin(i * 2.4) * size * 0.09,
          };
          const delay = noise(i + 73) * 0.095;
          const stem = ramp(0.025 + delay, 0.2 + delay, t);
          const split = ramp(0.18 + delay, 0.38 + delay, t);
          const second =
            projected[((c + 5) % columns) * rows + ((i * 3 + 2) % rows)];
          ctx.strokeStyle = "rgba(176,214,232," + 0.44 * fade + ")";
          ctx.lineWidth = 0.9;
          for (const [a, b, progress] of [
            [emitter, junction, stem],
            [junction, end, split],
            [junction, second, split],
          ] as const) {
            if (progress <= 0) continue;
            const x = a.x + (b.x - a.x) * progress,
              y = a.y + (b.y - a.y) * progress;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.fillStyle = "rgba(225,246,255," + 0.93 * fade + ")";
            ctx.beginPath();
            ctx.arc(x, y, progress < 1 ? 2.45 : 1.65, 0, TAU);
            ctx.fill();
          }
        }
      }

      // Immediate activation wave moves from the emblem to the first layer.
      if (running && t < 0.36) {
        const pulse = ramp(0, 0.36, t);
        const radius = Math.max(
          1,
          Math.min(width, height) * (0.07 + 0.54 * pulse),
        );
        ctx.beginPath();
        ctx.ellipse(
          width * 0.5,
          height * 0.43,
          radius,
          radius * (1 - 0.44 * pulse),
          -0.25,
          0,
          TAU,
        );
        ctx.strokeStyle = "rgba(214,240,255," + 0.82 * (1 - pulse) + ")";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      if (!running || t < 0.32) return;
      for (const dot of targets) {
        const start = (dot.nav ? 0.56 : 0.32) + dot.delay;
        if (t < start) continue;
        const u = ramp(start, (dot.nav ? 0.9 : 0.77) + dot.delay * 0.5, t);
        const fade = 1 - ramp(dot.nav ? 0.89 : 0.845, 0.995, t);
        if (fade <= 0) continue;
        const origin = projected[dot.origin];
        const arc = Math.sin(u * Math.PI);
        const x = origin.x + (dot.x - origin.x) * u + arc * dot.bend * size;
        const y =
          origin.y +
          (dot.y - origin.y) * u -
          arc * (0.09 + dot.bend * 0.4) * size;
        const s = dot.size * (0.36 + 0.64 * u);
        ctx.globalAlpha = fade * (0.35 + 0.65 * ramp(start, start + 0.075, t));
        ctx.fillStyle = u > 0.85 ? "#f4f7f7" : "#bce7fa";
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    }

    function loop(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      if (now - last > (phase === "running" ? 0 : 40)) {
        paint(now);
        last = now;
      }
      if (phase === "running" || !quiet()) frame = requestAnimationFrame(loop);
    }
    function refresh() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = -1000;
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    }
    function resize() {
      if (!hero || !canvas || !ctx) return;
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      // Dock the resting mesh in the space beside the real copy (above it on phones).
      const copy = hero.querySelector(".network-copy")?.getBoundingClientRect();
      const stacked = width <= 740;
      fieldLeft = stacked ? width * 0.46 : Math.max(width * 0.51, (copy ? copy.right - box.left : 0) + 18);
      fieldTop = stacked ? 64 : height * 0.12;
      fieldBottom = stacked ? Math.max(fieldTop + 20, (copy ? copy.top - box.top : height * 0.5) - 12) : height * 0.86;
      const fieldRight = width * (stacked ? 0.99 : 0.98);
      landingX = (fieldLeft + fieldRight) / 2;
      landingY = (fieldTop + fieldBottom) / 2;
      landingSize = Math.max(1, Math.min((fieldRight - fieldLeft) / 2.65, (fieldBottom - fieldTop) / 1.85));
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (phase === "running") targets = sampleLetters(hero, box, model.length);
      refresh();
    }
    function pointer(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const box = canvas!.getBoundingClientRect();
      pointerX = (event.clientX - box.left) / width - 0.5;
      pointerY = (event.clientY - box.top) / height - 0.5;
    }
    function resetPointer() {
      pointerX = 0;
      pointerY = 0;
    }
    const sizeObserver = new ResizeObserver(resize);
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const preferences = new MutationObserver(refresh);
    sizeObserver.observe(canvas);
    const copy = hero.querySelector(".network-copy");
    if (copy) sizeObserver.observe(copy);
    viewport.observe(canvas);
    preferences.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-pause-field"],
    });
    hero.addEventListener("pointermove", pointer);
    hero.addEventListener("pointerleave", resetPointer);
    media.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewport.disconnect();
      preferences.disconnect();
      hero.removeEventListener("pointermove", pointer);
      hero.removeEventListener("pointerleave", resetPointer);
      media.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [phase, started]);
  return <canvas className="neural-field" ref={ref} aria-hidden="true" />;
}
