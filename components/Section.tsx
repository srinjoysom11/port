import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  color: string;
  children: ReactNode;
}

export default function Section({
  id,
  title,
  color,
  children,
}: Props) {
  return (
    <section
      id={id}
      className="
        flex min-h-screen
        items-center
        border-b border-white/5
        px-10 py-20
      "
    >
      <div className="max-w-5xl">
        <h1
          className={`
            cyber-title
            mb-10
            text-5xl font-black
            tracking-[0.2em]
            ${color}
          `}
        >
          {title}
        </h1>

        <div className="cyber-text text-gray-300">
          {children}
        </div>
      </div>
    </section>
  );
}