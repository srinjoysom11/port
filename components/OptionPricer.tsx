"use client";

import { useState } from "react";

// A one-year European call under geometric Brownian motion.
const SPOT = 100;
const STRIKE = 100;
const RATE = 0.05;
const VOL = 0.2;
const EXACT = 10.45; // Black-Scholes price for the numbers above
const DAYS = 48;
const BATCH = 250;
const DRAWN = 28;

const WIDTH = 480;
const HEIGHT = 300;
const LOW = 60;
const HIGH = 185;
const xAt = (day: number) => ((day / DAYS) * WIDTH).toFixed(1);
const yAt = (price: number) => (HEIGHT - ((price - LOW) / (HIGH - LOW)) * HEIGHT).toFixed(1);

// Seeded, so the server and the browser draw the same first batch.
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulate(seed: number) {
  const uniform = random(seed);
  const normal = () => Math.sqrt(-2 * Math.log(1 - uniform())) * Math.cos(2 * Math.PI * uniform());
  const dt = 1 / DAYS;
  const paths: { d: string; pays: boolean }[] = [];
  let payoff = 0;
  for (let i = 0; i < BATCH; i++) {
    let price = SPOT;
    let d = `M0 ${yAt(SPOT)}`;
    for (let day = 1; day <= DAYS; day++) {
      price *= Math.exp((RATE - VOL ** 2 / 2) * dt + VOL * Math.sqrt(dt) * normal());
      if (i < DRAWN) d += `L${xAt(day)} ${yAt(price)}`;
    }
    payoff += Math.max(price - STRIKE, 0);
    if (i < DRAWN) paths.push({ d, pays: price > STRIKE });
  }
  return { paths, payoff };
}

const FIRST = { seed: 24, batches: 1, ...simulate(24) };

export default function OptionPricer() {
  const [run, setRun] = useState(FIRST);
  const count = run.batches * BATCH;
  const estimate = (Math.exp(-RATE) * run.payoff) / count;

  const more = () =>
    setRun((previous) => {
      const seed = previous.seed + 1;
      const { paths, payoff } = simulate(seed);
      return { seed, batches: previous.batches + 1, paths, payoff: previous.payoff + payoff };
    });

  return (
    <figure>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Simulated price paths of a stock over one year. Paths that finish above the strike price are drawn in white."
        className="block w-full"
      >
        <g key={run.seed} fill="none" strokeLinejoin="round" strokeLinecap="round">
          {[...run.paths]
            .sort((a, b) => Number(a.pays) - Number(b.pays))
            .map((path, i) => (
              <path
                key={i}
                d={path.d}
                pathLength={1}
                stroke={path.pays ? "#ffffff" : "#8f1d0b"}
                strokeWidth={path.pays ? 2.5 : 2}
                className="trace"
              />
            ))}
        </g>
        <line x1="0" x2={WIDTH} y1={yAt(STRIKE)} y2={yAt(STRIKE)} stroke="#17152a" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      </svg>
      <figcaption className="mt-4">
        <p className="text-lg leading-relaxed">
          What is the right to buy at 100 worth, a year from now? Simulate futures, average what the
          white ones pay.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5">
          <p aria-live="polite">
            <span className="display block text-4xl font-extrabold tracking-[-0.03em]">{estimate.toFixed(2)}</span>
            <span className="tabular-nums">
              from {count.toLocaleString("en-US")} paths; Black&ndash;Scholes says {EXACT}
            </span>
          </p>
          <button type="button" onClick={more} className="cursor-pointer rounded-full bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-white">
            Run {BATCH} more
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
