"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "man", name: "Man", hover: "hover:text-red-400", active: "text-red-400", bar: "bg-red-500" },
  { id: "coder", name: "Coder", hover: "hover:text-green-400", active: "text-green-400", bar: "bg-green-400" },
  { id: "scholar", name: "Scholar", hover: "hover:text-purple-400", active: "text-purple-400", bar: "bg-purple-400" },
  { id: "explorer", name: "Explorer", hover: "hover:text-cyan-400", active: "text-cyan-400", bar: "bg-cyan-400" },
];

export default function Sidebar() {
  const [active, setActive] = useState("man");

  useEffect(() => {
    // A section is current while it crosses a thin band 40% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="
        fixed inset-x-0 top-0 z-50 h-14
        border-b border-white/10 bg-black/90 backdrop-blur-md
        lg:inset-x-auto lg:left-0 lg:h-screen lg:w-60 lg:border-b-0 lg:border-r
      "
    >
      <ul className="flex h-full items-stretch justify-between px-2 lg:flex-col lg:items-start lg:justify-center lg:gap-6 lg:px-0">
        {links.map((link) => {
          const isActive = active === link.id;
          return (
            <li key={link.id} className="relative flex lg:w-full">
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`
                  cyber-title flex items-center px-2 text-xs uppercase tracking-wider
                  transition-colors duration-200 sm:px-6 sm:text-sm
                  lg:w-full lg:py-2 lg:pl-8 lg:text-base lg:tracking-[0.16em]
                  ${isActive ? link.active : `text-gray-400 ${link.hover}`}
                `}
              >
                <span className="mr-[0.5em] hidden lg:inline">The</span>
                {link.name}
              </a>
              <span
                aria-hidden="true"
                className={`
                  absolute inset-x-2 bottom-0 h-0.5 transition-opacity duration-200
                  lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-0.5
                  ${link.bar} ${isActive ? "opacity-100" : "opacity-0"}
                `}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
