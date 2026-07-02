const projects = [
  {
    title: "HTTP Proxy Server",
    description: "Caching proxy server in C++",
  },
  {
    title: "DNS Simulation",
    description: "Hierarchical DNS lookup simulator",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <h2 className="mb-12 text-4xl font-bold">
        Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-800 bg-slate-900 p-6"
          >
            <h3 className="mb-4 text-2xl font-semibold">
              {project.title}
            </h3>

            <p className="text-gray-400">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}