"use client";

import Image from "next/image";
import { useState } from "react";

const MOODS = [
  { key: "happy", label: "Happy", img: "/a1.jpg" },
  { key: "thinking", label: "Thinking", img: "/a2.jpg" },
  { key: "drunk", label: "Drunk", img: "/a3.jpg" },
  { key: "awkward", label: "Awkward", img: "/a4.jpg" },
];

const PROFILES = [
  { label: "GitHub", href: "https://github.com/srinjoysom11" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/srinjoy-som-0108b3275" },
];

export default function TheMan() {
  const [active, setActive] = useState(MOODS[0].key);

  return (
    <section
      id="man"
      aria-labelledby="man-title"
      className="relative isolate flex min-h-svh scroll-mt-14 items-center overflow-hidden px-5 pb-16 pt-28 sm:px-10 lg:scroll-mt-0 lg:py-16"
    >
      <Image
        src="/graduation.jfif"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="-z-20 object-cover opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/60 to-black" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 xl:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 id="man-title" className="cyber-title font-black text-red-500">
            <span className="block text-[clamp(2.75rem,8vw,6rem)] leading-none tracking-[0.06em]">
              THE MAN
            </span>
            <span className="mt-6 block text-2xl font-bold tracking-wide text-white sm:text-3xl">
              Srinjoy Som
            </span>
          </h1>

          <div className="mt-6 max-w-xl space-y-4 text-lg leading-8 text-gray-200">
            <p>
              Software engineer, and a Mathematics &amp; Computing graduate from IIT
              Guwahati.
            </p>
            <p className="text-gray-300">
              This is my personal space on the internet: the things I&apos;ve built, the
              courses I survived, and the knots I still can&apos;t put down.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="/pdfs/cv.pdf"
              download
              className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-500"
            >
              Download CV
            </a>
            {PROFILES.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="py-2 text-gray-200 underline decoration-red-500/60 underline-offset-8 transition-colors hover:text-white hover:decoration-red-400"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="relative mx-auto aspect-square w-full max-w-80 overflow-hidden rounded-full border-4 border-red-500">
            {/* All four stay mounted so switching moods cross-fades without a flash. */}
            {MOODS.map((mood) => (
              <Image
                key={mood.key}
                src={mood.img}
                alt={`Srinjoy Som, ${mood.label.toLowerCase()}`}
                aria-hidden={mood.key !== active}
                fill
                sizes="320px"
                loading="eager"
                className={`object-cover transition-opacity duration-300 ${
                  mood.key === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <div role="group" aria-label="Pick a mood" className="mt-8 grid grid-cols-2 gap-3">
            {MOODS.map((mood) => (
              <button
                key={mood.key}
                type="button"
                aria-pressed={mood.key === active}
                onClick={() => setActive(mood.key)}
                className={`cursor-pointer rounded-lg border px-4 py-3 font-medium transition-colors ${
                  mood.key === active
                    ? "border-red-500 bg-red-950 text-red-100"
                    : "border-white/20 bg-black/60 text-gray-300 hover:border-red-400/60 hover:text-white"
                }`}
              >
                {mood.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
