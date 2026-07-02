export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center">
      <div className="max-w-3xl text-center">
        <h1 className="mb-6 text-6xl font-bold">
          Srinjoy Som
        </h1>

        <p className="text-xl text-gray-300">
          Mathematics and Computing Student
        </p>

        <p className="mt-4 text-gray-400">
          Interested in complex dynamics,
          stochastic calculus,
          networks,
          operating systems,
          and quantitative finance.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-blue-600 px-6 py-3 hover:bg-blue-700"
          >
            View Projects
          </a>

          <a
            href="#blog"
            className="rounded-xl border border-gray-600 px-6 py-3 hover:bg-gray-800"
          >
            Read Blogs
          </a>
        </div>
      </div>
    </section>
  );
}