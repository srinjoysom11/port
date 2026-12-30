"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "projects", name: "Projects" },
  { id: "courses", name: "Courses" },
  { id: "research", name: "Research" },
  { id: "about", name: "About" },
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    // The current section is the one crossing the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-50% 0px -49.9% 0px" },
    );
    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 lg:bottom-6">
      <ul className="flex rounded-full bg-[#2b2847] p-1.5 text-[0.8125rem] text-white sm:text-base">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={`block rounded-full px-3 py-2 transition-colors duration-200 sm:px-5 ${
                active === link.id ? "bg-white text-ink" : "hover:bg-white/15"
              }`}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
