import Image from "next/image";
import { ReactNode } from "react";
import KnotFigure from "@/components/KnotFigure";
import Nav from "@/components/Nav";
import OptionPricer from "@/components/OptionPricer";
import { GITHUB, KNOT_LEAN, KNOT_PAPER, KNOT_REPO, KNOT_SITE, courses, projects } from "@/lib/content";

const external = { target: "_blank", rel: "noreferrer" };
const LINKEDIN = "https://www.linkedin.com/in/srinjoy-som-0108b3275";
const CODEFORCES = "https://codeforces.com/profile/srinjoysom11";

function Chapter({ id, title, ground, children }: { id: string; title: string; ground: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${ground} text-white`}>
      <div className="mx-auto max-w-[96rem] px-5 pb-28 pt-20 sm:px-10 lg:px-16 lg:pb-40 lg:pt-28">
        <h2 id={`${id}-title`} className="display text-[clamp(2.75rem,8vw,8rem)] font-extrabold leading-none tracking-[-0.04em]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        <section id="top" className="overflow-clip bg-[#ffc52b] text-ink">
          <div className="relative mx-auto grid min-h-svh max-w-[96rem] px-5 sm:px-10 lg:grid-cols-[7fr_5fr] lg:px-16">
            <div className="relative z-10 flex flex-col justify-center pt-14 lg:py-24">
              <h1 className="display text-[clamp(3.4rem,10.5vw,11rem)] font-black leading-[0.9] tracking-[-0.045em]">
                Srinjoy
                <br />
                Som
              </h1>
              <p className="mt-7 max-w-[33rem] text-pretty text-xl leading-relaxed sm:text-2xl sm:leading-relaxed lg:mt-9 lg:max-w-[min(33rem,40vw)]">
                Software engineer and Mathematics &amp; Computing graduate from IIT Guwahati. I build
                things, price options and collect hard maths courses.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-7 sm:text-lg">
                <a href="/pdfs/cv.pdf" download className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#d4321a] sm:px-7">
                  Download CV
                </a>
                <a href={GITHUB} {...external} className="link">GitHub</a>
                <a href={LINKEDIN} {...external} className="link">LinkedIn</a>
              </div>
            </div>
            <div className="relative mx-auto mt-6 aspect-[1100/1374] w-full max-w-md self-end lg:absolute lg:bottom-0 lg:right-10 lg:mt-0 lg:w-[min(46%,75svh)] lg:max-w-none">
              <Image
                src="/portrait-halftone.webp"
                alt="Halftone portrait of Srinjoy Som"
                fill
                preload
                unoptimized
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </section>

        <Chapter id="projects" title="Projects" ground="bg-[#d4321a]">
          <div className="mt-14 grid gap-x-20 gap-y-20 lg:mt-20 lg:grid-cols-[7fr_5fr]">
            <ul className="space-y-14">
              {projects.map((project) => (
                <li key={project.href}>
                  <a href={project.href} {...external} className="group grid gap-x-8 gap-y-5 sm:grid-cols-[15rem_1fr] sm:items-center">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[#7d1a0b]">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 240px, 90vw"
                        className="object-cover opacity-90 mix-blend-luminosity transition duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:mix-blend-normal"
                      />
                    </span>
                    <span className="block">
                      <span className="block text-2xl font-semibold leading-snug decoration-2 underline-offset-[6px] group-hover:underline">
                        {project.title}
                      </span>
                      <span className="mt-3 block max-w-[34rem] text-lg leading-relaxed">{project.description}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="text-lg">
                More on <a href={GITHUB} {...external} className="link">GitHub</a>, and contests on{" "}
                <a href={CODEFORCES} {...external} className="link">Codeforces</a>.
              </li>
            </ul>
            <div className="self-start lg:sticky lg:top-12">
              <OptionPricer />
            </div>
          </div>
        </Chapter>

        <Chapter id="courses" title="Courses" ground="bg-[#0b7a4b]">
          <p className="mt-8 max-w-[40rem] text-xl leading-relaxed">
            What I took, the book that got me through it, and my honest review.
          </p>
          <ul className="mt-14 border-b border-white/30">
            {courses.map((course) => (
              <li key={course.topic} className="grid gap-x-10 gap-y-2 border-t border-white/30 py-6 lg:grid-cols-[4fr_3fr_5fr] lg:items-baseline">
                <h3 className="text-2xl font-semibold leading-snug">{course.topic}</h3>
                <p className="text-lg text-white/90">{course.source}</p>
                <p className="display text-lg leading-relaxed lg:text-xl">{course.remark}</p>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="research" title="Research" ground="bg-ink">
          <div className="mt-14 grid items-center gap-x-20 gap-y-14 lg:mt-20 lg:grid-cols-[7fr_5fr]">
            <div>
              <h3 className="max-w-2xl text-3xl font-semibold leading-snug sm:text-4xl sm:leading-snug">
                The knot 5<sub>2</sub> needs 36 steps on the cubic lattice
              </h3>
              <div className="mt-7 max-w-[38rem] space-y-5 text-lg leading-relaxed text-white/90">
                <p>
                  Make a knot from unit sticks along the edges of a cubic grid. How few can you get
                  away with? The trefoil needs 24, the figure-eight 30, the cinquefoil 34. We prove
                  that 5<sub>2</sub> needs exactly 36.
                </p>
                <p>
                  The proof pairs an exhaustive computer search with a formalisation in the Lean 4
                  proof assistant. Joint work with Chaitanya Chhabra, as co‑first authors.
                </p>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg">
                <a href={KNOT_REPO} {...external} className="rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ffc52b]">
                  (K)not Theory on GitHub
                </a>
                <a href={KNOT_SITE} {...external} className="link">Interactive paper</a>
                <a href={KNOT_PAPER} {...external} className="link">PDF</a>
                <a href={KNOT_LEAN} {...external} className="link">Lean proof</a>
              </div>
              <p className="mt-10 max-w-[38rem] text-lg leading-relaxed text-white/90">
                New to knots? I also wrote a{" "}
                <a href="/pdfs/knot-theory.pdf" className="link">six-page introduction</a>.
              </p>
            </div>
            <KnotFigure />
          </div>
        </Chapter>

        <Chapter id="about" title="About" ground="bg-[#0f6fc0]">
          <div className="mt-14 grid items-center gap-x-20 gap-y-12 lg:mt-20 lg:grid-cols-[5fr_7fr]">
            <Image
              src="/IMG-20260702-WA0010.jpg"
              alt="Srinjoy on a pickleball court, holding a paddle"
              width={436}
              height={542}
              className="w-full max-w-md rounded-[2.5rem]"
            />
            <div>
              <div className="max-w-[36rem] space-y-6 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
                <p>
                  I&apos;m Srinjoy. I studied Mathematics &amp; Computing at IIT Guwahati, and now I
                  work as a software engineer.
                </p>
                <p>
                  Away from the screen you&apos;ll find me at a quiz or on a pickleball court. This
                  site is my corner of the internet for everything else. I hope you found something
                  interesting.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg">
                <a href={LINKEDIN} {...external} className="rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-ink hover:text-white">
                  Connect on LinkedIn
                </a>
                <a href={GITHUB} {...external} className="link">GitHub</a>
                <a href="/pdfs/cv.pdf" download className="link">Download CV</a>
              </div>
            </div>
          </div>
        </Chapter>
      </main>
    </>
  );
}
