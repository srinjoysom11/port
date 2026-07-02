"use client";

const links = [
  {
    name: "THE MAN",
    href: "#man",
    color: "hover:text-red-500",
  },
  {
    name: "THE CODER",
    href: "#coder",
    color: "hover:text-green-400",
  },
  {
    name: "THE SCHOLAR",
    href: "#scholar",
    color: "hover:text-purple-400",
  },
  {
    name: "THE EXPLORER",
    href: "#explorer",
    color: "hover:text-cyan-400",
  },
];

export default function Sidebar() {
  return (
    <aside
      className="
        fixed left-0 top-0
        flex h-screen w-64
        flex-col justify-center
        border-r border-white/10
        bg-black/70
        backdrop-blur-xl
        px-8
      "
    >
      <div className="space-y-10">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={`
              cyber-title
              block text-lg tracking-[0.3em]
              text-gray-500
              transition-all duration-300
              hover:translate-x-2
              ${link.color}
            `}
          >
            {link.name}
          </a>
        ))}
      </div>
    </aside>
  );
}