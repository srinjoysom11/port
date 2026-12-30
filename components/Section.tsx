import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  color: string;
  intro?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}

export default function Section({ id, title, color, intro, aside, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-14 border-t border-white/10 px-5 py-20 sm:px-10 lg:scroll-mt-0 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-12 flex items-end justify-between gap-8">
          <div>
            <h2 id={`${id}-title`} className={`cyber-title section-title ${color}`}>
              {title}
            </h2>
            {intro && <div className="mt-5 max-w-2xl leading-7 text-gray-300">{intro}</div>}
          </div>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}
