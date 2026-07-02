const courses = [
  "Real Analysis",
  "Complex Analysis",
  "Topology",
  "Stochastic Calculus",
  "Operating Systems",
];

export default function Courses() {
  return (
    <section
      id="courses"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <h2 className="mb-12 text-4xl font-bold">
        Courses
      </h2>

      <div className="flex flex-wrap gap-4">
        {courses.map((course, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-700 px-4 py-2"
          >
            {course}
          </div>
        ))}
      </div>
    </section>
  );
}