"use client";

import { useEffect, useRef, useState } from "react";
import { STEPS_PER_STRAND, WORD } from "@/lib/knot";
import type { KnotScene } from "@/lib/knot-scene";

const TONES = ["text-[#ff6a52]", "text-[#2ccb85]", "text-[#a98cff]", "text-[#56b7ff]"];

export default function KnotFigure() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<KnotScene | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [steps, setSteps] = useState(WORD.length);

  useEffect(() => {
    const element = canvas.current!;
    let gone = false;
    // The 3D code is only fetched once the figure is about to be seen.
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const { createKnotScene } = await import("@/lib/knot-scene");
          if (!gone) scene.current = createKnotScene(element);
        } catch (error) {
          console.warn("Knot figure unavailable:", error);
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const release = () => {
    drag.current = null;
  };

  return (
    <figure>
      <canvas
        ref={canvas}
        tabIndex={0}
        role="img"
        aria-label="The knot 5₂ built from 36 unit steps on the cubic lattice. Use the arrow keys to turn it."
        className="block aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const { x, y } = drag.current;
          scene.current?.turn((event.clientX - x) * 0.009, (event.clientY - y) * 0.009);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(event) => {
          const move = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[event.key];
          if (!move) return;
          event.preventDefault();
          scene.current?.turn(move[0], move[1]);
        }}
      />
      <figcaption>
        <p className="display flex flex-wrap gap-y-1 text-base font-medium sm:text-lg">
          <span className="sr-only">Knot word: {WORD}</span>
          {[...WORD].map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`w-[5.55%] text-center ${i < steps ? TONES[Math.floor(i / STEPS_PER_STRAND)] : "text-white/25"}`}
            >
              {letter}
            </span>
          ))}
        </p>
        <label className="mt-4 flex items-center gap-4">
          <span className="w-28 shrink-0 tabular-nums">Step {steps} of 36</span>
          <input
            type="range"
            min={1}
            max={WORD.length}
            value={steps}
            onChange={(event) => {
              const next = Number(event.target.value);
              setSteps(next);
              scene.current?.build(next);
            }}
            className="h-8 min-w-0 flex-1 cursor-pointer accent-white"
          />
        </label>
        <p className="mt-2 text-white/75">
          Each letter is a step east, west, north, south, up or down. Drag the knot to turn it.
        </p>
      </figcaption>
    </figure>
  );
}
