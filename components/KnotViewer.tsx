"use client";

import { useEffect, useRef, useState } from "react";

// The 36-step 5_2 polygon from the paper: one letter per unit step
// (east/west, north/south, up/down).
const WORD = "eeennuwwwwssseennwuueedddnnuuswsswdd";
const STEP: Record<string, [number, number, number]> = {
  e: [1, 0, 0], w: [-1, 0, 0],
  n: [0, 1, 0], s: [0, -1, 0],
  u: [0, 0, 1], d: [0, 0, -1],
};
const RGB: Record<string, [number, number, number]> = {
  e: [34, 211, 238], w: [34, 211, 238],
  n: [96, 140, 255], s: [96, 140, 255],
  u: [236, 244, 250], d: [236, 244, 250],
};
const LETTER_COLOR: Record<string, string> = {
  e: "text-cyan-400", w: "text-cyan-400",
  n: "text-[#608cff]", s: "text-[#608cff]",
  u: "text-gray-100", d: "text-gray-100",
};

type Point = [number, number, number];

const VERTICES: Point[] = (() => {
  const points: Point[] = [[0, 0, 0]];
  for (const letter of WORD) {
    const [x, y, z] = points[points.length - 1];
    const [dx, dy, dz] = STEP[letter];
    points.push([x + dx, y + dy, z + dz]);
  }
  const mid = [0, 1, 2].map((axis) => {
    const values = points.map((p) => p[axis]);
    return (Math.min(...values) + Math.max(...values)) / 2;
  });
  return points.map((p) => [p[0] - mid[0], p[1] - mid[1], p[2] - mid[2]]);
})();
const PIECES = 6;
const RADIUS = Math.max(...VERTICES.map((p) => Math.hypot(...p)));

function draw(canvas: HTMLCanvasElement, yaw: number, pitch: number, steps: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const scale = (Math.min(width, height) * 0.47) / RADIUS;
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const projected = VERTICES.map(([x, y, z]) => {
    const rx = x * cy - y * sy;
    const ry = x * sy + y * cy;
    const depth = ry * cp - z * sp; // larger = farther away
    const k = scale / (1 + depth * 0.035);
    return { x: width / 2 + rx * k, y: height / 2 - (ry * sp + z * cp) * k, depth };
  });

  const thickness = scale * 0.36;
  type Projected = (typeof projected)[number];
  const pieces: { letter: string; a: Projected; b: Projected; depth: number; joint?: boolean }[] = [];
  const lerp = (a: Projected, b: Projected, t: number) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    depth: a.depth + (b.depth - a.depth) * t,
  });
  // Short pieces depth-sort correctly where whole sticks would not.
  for (let i = 0; i < steps; i++) {
    const [letter, from, to] = [WORD[i], projected[i], projected[i + 1]];
    for (let j = 0; j < PIECES; j++) {
      const a = lerp(from, to, Math.max(0, (j - 0.15) / PIECES));
      const b = lerp(from, to, Math.min(1, (j + 1.15) / PIECES));
      pieces.push({ letter, a, b, depth: (a.depth + b.depth) / 2 });
    }
    // Round off corners and the two loose ends of an unfinished walk.
    if (i === 0 || WORD[i - 1] !== letter) {
      pieces.push({ letter, a: from, b: from, depth: from.depth, joint: true });
    }
    if (i === steps - 1) pieces.push({ letter, a: to, b: to, depth: to.depth, joint: true });
  }
  pieces.sort((p, q) => q.depth - p.depth);

  for (const { letter, a, b, depth, joint } of pieces) {
    const light = 0.74 - (depth / RADIUS) * 0.26;
    // Dark rim, body, highlight: reads as a lit tube, and the rim marks crossings.
    for (const [size, shade] of [[1, 0.22], [0.76, 0.85], [0.3, 1.1]]) {
      const [r, g, bl] = RGB[letter].map((c) => Math.min(255, Math.round(c * light * shade)));
      const color = `rgb(${r} ${g} ${bl})`;
      ctx.beginPath();
      if (joint) {
        ctx.fillStyle = color;
        ctx.arc(a.x, a.y, (thickness * size) / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = color;
        ctx.lineWidth = thickness * size;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }
}

export default function KnotViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const view = useRef({ yaw: 0.55, pitch: 0.5, steps: WORD.length, dragging: false, spin: true });
  const redraw = useRef<() => void>(() => {});
  const [steps, setSteps] = useState(WORD.length);
  const [spinning, setSpinning] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const state = view.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let visible = false;

    const paint = () => draw(canvas, state.yaw, state.pitch, state.steps);
    const tick = (now: number) => {
      if (state.spin && !state.dragging && !reduced.matches) {
        state.yaw += Math.min(now - last, 50) * 0.00025;
        paint();
      }
      last = now;
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    redraw.current = paint;

    const resize = new ResizeObserver(paint);
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  const rotate = (dx: number, dy: number) => {
    const state = view.current;
    state.yaw += dx;
    state.pitch = Math.max(-1.5, Math.min(1.5, state.pitch + dy));
    redraw.current();
  };

  return (
    <figure className="min-w-0">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="The knot 5₂ built from 36 unit steps on the cubic lattice. Drag, or use the arrow keys, to rotate it."
        className="block aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          view.current.dragging = true;
        }}
        onPointerMove={(e) => {
          if (view.current.dragging) rotate(e.movementX * 0.009, e.movementY * 0.009);
        }}
        onPointerUp={() => (view.current.dragging = false)}
        onPointerCancel={() => (view.current.dragging = false)}
        onKeyDown={(e) => {
          const move = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
          if (!move) return;
          e.preventDefault();
          rotate(move[0], move[1]);
        }}
      />

      <figcaption className="mt-2 text-sm text-gray-300">
        <p className="cyber-text break-all text-[0.95rem] leading-6" aria-label={`Knot word: ${WORD}`}>
          {[...WORD].map((letter, i) => (
            <span key={i} aria-hidden="true" className={i < steps ? LETTER_COLOR[letter] : "text-gray-700"}>
              {letter}
            </span>
          ))}
        </p>
        <div className="mt-4 flex items-center gap-4">
          <label className="flex min-w-0 flex-1 items-center gap-3">
            <span className="whitespace-nowrap tabular-nums">Step {steps} of {WORD.length}</span>
            <input
              type="range"
              min={1}
              max={WORD.length}
              value={steps}
              onChange={(e) => {
                const next = Number(e.target.value);
                setSteps(next);
                view.current.steps = next;
                redraw.current();
              }}
              className="h-6 min-w-0 flex-1 cursor-pointer accent-cyan-400"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              view.current.spin = !spinning;
              setSpinning(!spinning);
            }}
            className="w-24 cursor-pointer rounded-md border border-cyan-400/40 py-2 text-cyan-200 transition-colors hover:border-cyan-300 hover:text-white motion-reduce:hidden"
          >
            {spinning ? "Stop spin" : "Spin"}
          </button>
        </div>
        <p className="mt-3 text-gray-400">
          Drag to rotate. Each letter is one step: east, west, north, south, up, down.
        </p>
      </figcaption>
    </figure>
  );
}
