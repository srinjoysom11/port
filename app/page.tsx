import Sidebar from "@/components/Sidebar";
import Section from "@/components/Section";
import TheMan from "@/components/theman";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Sidebar />

      <div className="ml-64">

        {/* THE MAN */}
        <TheMan />

        {/* THE CODER */}
        <section
          id="coder"
          className="relative min-h-screen overflow-hidden bg-black"
        >
          {/* BACKGROUND */}
          <div
            className="
              absolute inset-0
              bg-[url('/pacman.jfif')]
              bg-cover bg-center bg-fixed
              opacity-20
            "
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

          <div
            className="
              relative z-10
              flex min-h-screen
              items-center
              px-10 py-20
            "
          >
            <div className="max-w-6xl mx-auto w-full">

              {/* TITLE */}
              <div className="mb-14">
                <h1
                  className="
                    cyber-title
                    text-6xl font-black
                    tracking-[0.2em]
                    text-green-400
                  "
                >
                  THE CODER
                </h1>

                <div
                  className="
                    mt-4
                    cyber-text
                    text-sm
                    uppercase
                    tracking-[0.25em]
                    text-green-500
                  "
                >
                  <a
                    href="https://github.com/srinjoysom11"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-green-300"
                  >
                    Go to github
                  </a>

                  <span className="mx-3 text-green-800">//</span>

                  <a
                    href="https://codeforces.com/profile/srinjoysom11"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-green-300"
                  >
                    Check my Cf
                  </a>
                </div>
              </div>

              {/* PROJECTS */}
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

                {/* CARD 1 */}
                <div
                  className="
                    group
                    rounded-3xl
                    border border-green-500/20
                    bg-green-500/5
                    p-4
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(34,197,94,0.08)]
                    transition
                    hover:border-green-400/50
                    hover:shadow-[0_0_50px_rgba(34,197,94,0.18)]
                  "
                >
                  <a
                    href="https://github.com/srinjoysom11/Monte-Carlo-and-Numerical-Methods-for-Computational-Finance.git"
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-square overflow-hidden rounded-2xl"
                  >
                    <img
                      src="/git1.png"
                      alt="HTTP Proxy Server"
                      className="
                        h-full w-full
                        object-cover
                        grayscale-[30%]
                        transition
                        duration-500
                        group-hover:scale-105
                        group-hover:grayscale-0
                      "
                    />
                  </a>

                  <h2 className="mt-5 text-xl font-bold text-green-400">
                    Monte Carlo & Numerical Methods For Finance
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    Option pricing (europian , american , asian , barrier etc) calculation using monte carlo methods and numerical solution of 
                    differential equations.
                  </p>
                  <div
                    className="
                      mt-4
                      text-xs uppercase
                      tracking-[0.15em]
                      text-green-500
                    "
                  >
                    Finance // scientific Computing 
                  </div>
                </div>

                {/* CARD 2 */}
                <div
                  className="
                    group
                    rounded-3xl
                    border border-green-500/20
                    bg-green-500/5
                    p-4
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(34,197,94,0.08)]
                    transition
                    hover:border-green-400/50
                    hover:shadow-[0_0_50px_rgba(34,197,94,0.18)]
                  "
                >
                  <a
                    href="https://github.com/srinjoysom11/Latticeknots.git"
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-square overflow-hidden rounded-2xl"
                  >
                    <img
                      src="/git2.webp"
                      alt="Complex Dynamics Explorer"
                      className="
                        h-full w-full
                        object-cover
                        grayscale-[30%]
                        transition
                        duration-500
                        group-hover:scale-105
                        group-hover:grayscale-0
                      "
                    />
                  </a>

                  <h2 className="mt-5 text-xl font-bold text-green-400">
                    Lattice Knot
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    Investigating lattice knots using computation methods. 
                    Generating knot words of various length and applying elementary opertions to them . 
                  </p>
                  <div
                    className="
                      mt-4
                      text-xs uppercase
                      tracking-[0.15em]
                      text-green-500
                    "
                  >
                    Topology // Knot-theory 
                  </div>
                </div>

                {/* CARD 3 */}
                <div
                  className="
                    group
                    rounded-3xl
                    border border-green-500/20
                    bg-green-500/5
                    p-4
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(34,197,94,0.08)]
                    transition
                    hover:border-green-400/50
                    hover:shadow-[0_0_50px_rgba(34,197,94,0.18)]
                  "
                >
                  <a
                    href="https://github.com/skrj-gh/computer-networks.git"
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-square overflow-hidden rounded-2xl"
                  >
                    <img
                      src="/git3.jfif"
                      alt="Project three"
                      className="
                        h-full w-full
                        object-cover
                        grayscale-[30%]
                        transition
                        duration-500
                        group-hover:scale-105
                        group-hover:grayscale-0
                      "
                    />
                  </a>

                  <h2 className="mt-5 text-xl font-bold text-green-400">
                    Playing With Networks
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    Exploring various topics of computer networks , eg. simulating switch fabric , network programming , routing protocols etc.
                  </p>
                  <div
                    className="
                      mt-4
                      text-xs uppercase
                      tracking-[0.15em]
                      text-green-500
                    "
                  >
                    Computer Networks // Network science
                  </div>
                </div>

                {/* CARD 4 — placeholder */}
                <div
                  className="
                    group
                    rounded-3xl
                    border border-green-500/20
                    bg-green-500/5
                    p-4
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(34,197,94,0.08)]
                    transition
                    hover:border-green-400/50
                    hover:shadow-[0_0_50px_rgba(34,197,94,0.18)]
                  "
                >
                  <a
                    href="https://github.com/srinjoysom11/KRITI2024.git"
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-square overflow-hidden rounded-2xl"
                  >
                    <img
                      src="/git4.jfif"
                      alt="Placeholder project"
                      className="
                        h-full w-full
                        object-cover
                        grayscale-[30%]
                        transition
                        duration-500
                        group-hover:scale-105
                        group-hover:grayscale-0
                      "
                    />
                  </a>

                  <h2 className="mt-5 text-xl font-bold text-green-400">
                    Trading using open interest data.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    Bank nifty trading using open interest and PCR ratio.
                  </p>
                  <div
                    className="
                      mt-4
                      text-xs uppercase
                      tracking-[0.15em]
                      text-green-500
                    "
                  >
                    Trading // Options
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* THE SCHOLAR */}
        <Section
          id="scholar"
          title="THE SCHOLAR"
          color="text-purple-400"
        >
          <div
            className="
              overflow-hidden
              rounded-3xl
              border border-purple-500/20
              bg-purple-500/5
              backdrop-blur-xl
            "
          >
            {/* HEADER */}
            <div
              className="
                grid grid-cols-3
                border-b border-purple-500/20
                bg-purple-500/10
                px-6 py-5
                cyber-title
                text-sm
                tracking-[0.2em]
                text-purple-300
              "
            >
              <div>COURSE</div>
              <div>ARCHIVE</div>
              <div>REMARK</div>
            </div>

            {/* SCROLLABLE BODY */}
            <div className="scholar-scroll max-h-[450px] overflow-y-auto">
              {[
                {
                  topic: "Real Analysis",
                  source: "Bartle & Sherbert, Carothers",
                  remark: "1+0=1? Prove it.",
                },
                {
                  topic: "Complex Analysis",
                  source: "Any Book",
                  remark: "Analysing the 'Analytic'.",
                },
                {
                  topic: "Number Theory and Modern Algebra",
                  source: "David Burton, I.N Herstein",
                  remark: "THE BEST (10/10)",
                },
                {
                  topic: "Operating Systems",
                  source: "XV6",
                  remark: "Important for your systems job.",
                },
                {
                  topic: "Discrete Mathematics",
                  source: "",
                  remark: "1,2 ka 4.. Learn to count",
                },
                {
                  topic: "Probability Theory",
                  source: "",
                  remark: "4cr ki naukri",
                },
                {
                  topic: "Galois Theory",
                  source: "",
                  remark: "Some problems you cannot solve. (Iykyk)",
                },
                {
                  topic: "Financial Mathematics I",
                  source: "Conway",
                  remark: "Commerce crash course.",
                },
                {
                  topic: "Stochastic Calculus",
                  source: "Shreve II",
                  remark: "Shake it up, shake it down. Speed it up now.",
                },
                {
                  topic: "FE II",
                  source: "",
                  remark: "F for Fun. F for Finance.",
                },
                {
                  topic: "Graph Theory",
                  source: "",
                  remark: "Emily in Paris. Euler in Koenisberg.",
                },
                {
                  topic: "Numerical Analysis",
                  source: "Jain, Iyengar, Jain",
                  remark: "Comedy of Errors.",
                },
                {
                  topic: "Matrix Computation",
                  source: "",
                  remark: "Glitch in the matrix.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="
                    grid grid-cols-3
                    border-b border-purple-500/10
                    px-6 py-5
                    transition duration-300
                    hover:bg-purple-500/5
                  "
                >
                  <div className="text-purple-300">{item.topic}</div>
                  <div className="text-gray-400">{item.source}</div>
                  <div className="italic text-gray-500">{item.remark}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* THE EXPLORER */}
        <Section
          id="explorer"
          title="THE EXPLORER"
          color="text-cyan-400"
        >
          <div className="max-w-3xl">
            <a
              href="/pdfs/knot-theory.pdf"
              className="
                block
                rounded-xl
                border border-cyan-500/20
                bg-cyan-500/5
                px-6 py-5
                transition
                hover:border-cyan-400
              "
            >
              <h2 className="text-2xl font-semibold text-cyan-400">
                (K)Not Porn
              </h2>

              <p className="mt-2 text-gray-400">
                A short introduction to knots, links,
                and a few topological curiosities.
              </p>

              <p
                className="
                  mt-4
                  text-xs
                  uppercase
                  tracking-widest
                  text-cyan-600
                "
              >
                Topology
              </p>
            </a>
          </div>
        </Section>

      </div>
    </main>
  );
}
