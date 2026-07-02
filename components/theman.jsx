"use client";

import { useState } from "react";

const MOODS = [
  { key: "happy", label: "Happy", img: "/a1.jpg" },
  { key: "thinking", label: "Thinking", img: "/a2.jpg" },
  { key: "drunk", label: "Drunk", img: "/a3.jpg" },
  { key: "awake", label: "Awkward", img: "/a4.jpg" },
];

export default function TheMan() {
  const [active, setActive] = useState(MOODS[0].key);
  const current = MOODS.find((m) => m.key === active);

  return (
    <section id="man" className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/graduation.jfif"
          alt="Background"
          className="h-full w-full object-cover opacity-50 blur-[2px] scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-screen items-center px-10 py-20">
        <div className="mx-auto w-full max-w-7xl">
          {/* TITLE */}
          <h1 className="cyber-title mb-12 text-6xl font-black tracking-[0.2em] text-red-500">
            THE MAN
          </h1>

          {/* MAIN */}
          <div className="grid gap-10 lg:grid-cols-2">
            {/* PHOTO / MOOD SELECTOR */}
            <div className="rounded-3xl border border-red-500/20 bg-black/30 p-8 backdrop-blur-md">
              <p className="mb-6 text-xs uppercase tracking-[0.35em] text-red-400">
                Pick a Mood
              </p>

              <div className="flex flex-col items-center">
                {/* Photo */}
                <div
                  key={current.img}
                  className="
                    mb-8
                    h-64
                    w-64
                    overflow-hidden
                    rounded-full
                    border-4
                    border-red-400
                    shadow-[0_0_40px_rgba(239,68,68,0.35)]
                    animate-[fadeIn_0.4s_ease]
                  "
                >
                  <img
                    src={current.img}
                    alt={current.label}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h2 className="text-3xl font-bold tracking-wider text-red-300">
                  Srinjoy Som
                </h2>

                <p className="mt-2 text-sm tracking-[0.25em] text-gray-400">
                  {current.label.toUpperCase()}
                </p>

                {/* MOOD BUTTONS */}
                <div className="mt-10 grid w-full grid-cols-2 gap-5">
                  {MOODS.map((mood) => {
                    const isActive = mood.key === active;
                    return (
                      <button
                        key={mood.key}
                        onClick={() => setActive(mood.key)}
                        className={`
                          rounded-xl
                          border
                          px-4
                          py-4
                          text-sm
                          font-semibold
                          uppercase
                          tracking-[0.25em]
                          transition-all
                          duration-300
                          ${
                            isActive
                              ? "border-red-400 bg-red-500/20 text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.25)]"
                              : "border-white/10 bg-white/5 text-gray-300 hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-200"
                          }
                        `}
                      >
                        {mood.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ABOUT */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur-md">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-red-400">
                  About This Website
                </p>

                <h2 className="mt-5 text-4xl font-bold text-white">Welcome.</h2>

                <div className="mt-8 space-y-6 text-lg leading-8 text-gray-300">
                  <p>
                    This website is my personal space on the internet where I
                    document my journey as a software engineer and a Mathematics &
                    Computing graduate from IIT Guwahati.
                  </p>

                  <p>
                    Here you&apos;ll find my projects, competitive programming profile,
                    technical blogs, coursework, research work, internships and the
                    technologies that I enjoy working with.
                  </p>

                  <p>
                    Whether you&apos;re here to know more about me or explore my work,
                    I hope you discover something interesting.
                  </p>
                </div>
              </div>

              {/* DOWNLOAD */}
              <div className="mt-12">
                <a
                  href="/pdfs/cv.pdf"
                  download
                  className="
                    inline-flex
                    items-center
                    gap-3
                    rounded-xl
                    border
                    border-red-500/30
                    bg-red-500/10
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    uppercase
                    tracking-[0.25em]
                    text-red-300
                    transition-all
                    duration-300
                    hover:border-red-400
                    hover:bg-red-500/20
                    hover:shadow-[0_0_20px_rgba(239,68,68,0.25)]
                  "
                >
                  ↓ Download CV
                </a>
              </div>
            </div>
          </div>

          {/* FOLLOW ME */}
          <div className="mt-14 inline-flex items-center gap-5 rounded-2xl border border-white/10 bg-black/25 px-6 py-4 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-gray-400">
              Follow Me on
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/srinjoysom11"
                target="_blank"
                rel="noreferrer"
                className="text-sm tracking-wide text-gray-300 transition hover:text-white"
              >
                GitHub
              </a>

              <div className="h-4 w-px bg-white/10" />

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm tracking-wide text-gray-300 transition hover:text-white"
              >
                LinkedIn
              </a>

              <div className="h-4 w-px bg-white/10" />

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm tracking-wide text-gray-300 transition hover:text-white"
              >
                X
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}