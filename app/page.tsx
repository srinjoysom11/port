import Image from "next/image";
import KnotViewer from "@/components/KnotViewer";
import Section from "@/components/Section";
import Sidebar from "@/components/Sidebar";
import TheMan from "@/components/theman";
import {
  GITHUB,
  KNOT_LEAN,
  KNOT_PAPER,
  KNOT_REPO,
  KNOT_SITE,
  courses,
  projects,
} from "@/lib/content";

const external = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <>
      <Sidebar />

      <main className="lg:ml-60">
        <TheMan />

        <Section
          id="coder"
          title="THE CODER"
          color="text-green-400"
          intro={
            <p>
              More on{" "}
              <a href={GITHUB} {...external} className="text-link decoration-green-500">
                GitHub
              </a>
              , and contests on{" "}
              <a
                href="https://codeforces.com/profile/srinjoysom11"
                {...external}
                className="text-link decoration-green-500"
              >
                Codeforces
              </a>
              .
            </p>
          }
          aside={<div aria-hidden="true" className="pacman hidden shrink-0 xl:block" />}
        >
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.href}>
                <a href={project.href} {...external} className="group block">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-green-500/25 transition-colors group-hover:border-green-400">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 1024px) 36rem, (min-width: 640px) 50vw, 100vw"
                      className="object-cover brightness-75 grayscale-[40%] transition duration-300 group-hover:brightness-100 group-hover:grayscale-0"
                    />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-green-400 group-hover:underline group-hover:underline-offset-4">
                    {project.title}
                  </h3>
                  <p className="mt-2 leading-7 text-gray-300">{project.description}</p>
                  <p className="cyber-text mt-3 text-sm text-green-500">{project.topics}</p>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="scholar" title="THE SCHOLAR" color="text-purple-400">
          <table className="block w-full text-left sm:table">
            <thead className="sr-only sm:not-sr-only sm:table-header-group">
              <tr className="border-b border-purple-400/50 text-purple-300">
                <th scope="col" className="w-[36%] pb-4 pr-6 font-semibold">Course</th>
                <th scope="col" className="w-[28%] pb-4 pr-6 font-semibold">Archive</th>
                <th scope="col" className="pb-4 font-semibold">Remark</th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {courses.map((course) => (
                <tr
                  key={course.topic}
                  className="block border-b border-white/10 py-4 transition-colors hover:bg-purple-500/10 sm:table-row"
                >
                  <th scope="row" className="block text-lg font-medium text-white sm:table-cell sm:py-4 sm:pr-6 sm:text-base">
                    {course.topic}
                  </th>
                  <td className={`text-gray-400 sm:table-cell sm:py-4 sm:pr-6 ${course.source ? "block" : "hidden"}`}>
                    {course.source}
                  </td>
                  <td className="cyber-text mt-1 block text-sm leading-6 text-purple-200 sm:table-cell sm:py-4">
                    {course.remark}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section id="explorer" title="THE EXPLORER" color="text-cyan-400">
          <div className="grid items-center gap-x-14 gap-y-12 xl:grid-cols-2">
            <article className="xl:order-2">
              <h3 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                The knot 5<sub>2</sub> needs 36 steps on the cubic lattice
              </h3>
              <div className="mt-6 space-y-4 text-lg leading-8 text-gray-300">
                <p>
                  Build a knot from unit sticks along the edges of a cubic grid. How few can
                  you get away with? The trefoil takes 24, the figure-eight 30, the
                  cinquefoil 34. We prove that 5<sub>2</sub> takes exactly 36.
                </p>
                <p>
                  The proof pairs an exhaustive computer search with a formalisation in the
                  Lean 4 proof assistant. Joint work with Chaitanya Chhabra, as co-first
                  authors.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={KNOT_REPO}
                  {...external}
                  className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-black transition-colors hover:bg-cyan-300"
                >
                  (K)not Theory on GitHub
                </a>
                <a
                  href={KNOT_SITE}
                  {...external}
                  className="rounded-lg border border-cyan-400/50 px-6 py-3 font-semibold text-cyan-200 transition-colors hover:border-cyan-300 hover:text-white"
                >
                  Interactive paper
                </a>
              </div>
              <p className="mt-6 text-gray-300">
                Or go straight to the{" "}
                <a href={KNOT_PAPER} {...external} className="text-link decoration-cyan-500">PDF</a> or the{" "}
                <a href={KNOT_LEAN} {...external} className="text-link decoration-cyan-500">Lean sources</a>.
              </p>
            </article>
            <KnotViewer />
          </div>

          <a
            href="/pdfs/knot-theory.pdf"
            className="group mt-20 block border-y border-cyan-400/30 py-8 transition-colors hover:border-cyan-300"
          >
            <h3 className="text-2xl font-semibold text-cyan-400 group-hover:underline group-hover:underline-offset-4">
              (K)Not Porn
            </h3>
            <p className="mt-2 max-w-2xl leading-7 text-gray-300">
              New to all this? Start here: a short introduction to knots, links, and a few
              topological curiosities. 6-page PDF.
            </p>
          </a>
        </Section>
      </main>
    </>
  );
}
