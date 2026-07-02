export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-800 bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Srinjo</h1>

        <div className="flex gap-6 text-sm">
          <a href="#projects" className="hover:text-blue-400">
            Projects
          </a>

          <a href="#courses" className="hover:text-blue-400">
            Courses
          </a>

          <a href="#blog" className="hover:text-blue-400">
            Blog
          </a>
        </div>
      </div>
    </nav>
  );
}