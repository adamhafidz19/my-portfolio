"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TransitionEvent,
} from "react";
import { cn } from "@/lib/utils";
import { SkillLogo, skillImages } from "./skillLogos";

type OrbitingLogo = { id: number; name: string; leaving: boolean };

type SkillCardProps = {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
  skills: readonly string[];
  className?: string;
};

export function SkillCard({
  number,
  icon,
  title,
  description,
  skills,
  className,
}: SkillCardProps) {
  // Logo 0 is already in place on load; later ones orbit in.
  const [logos, setLogos] = useState<OrbitingLogo[]>([
    { id: 0, name: skills[0], leaving: false },
  ]);
  const lastId = useRef(0);
  const selected = logos.find((logo) => !logo.leaving)?.name;

  // Fetch image logos early so they are ready before they orbit in.
  useEffect(() => {
    for (const skill of skills) {
      const image = skillImages[skill];
      if (image) new Image().src = image.src;
    }
  }, [skills]);

  function selectSkill(name: string) {
    if (name === selected) return;
    const id = ++lastId.current;
    setLogos((current) => [
      ...current.map((logo) => ({ ...logo, leaving: true })),
      { id, name, leaving: false },
    ]);
  }

  function removeLogo(id: number) {
    setLogos((current) => current.filter((logo) => logo.id !== id));
  }

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white p-6 shadow-[0_8px_30px_-12px_rgba(17,24,39,0.08)] sm:p-8 dark:border-zinc-800 dark:bg-[#131013] dark:shadow-none",
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none">
        {logos.map((logo) => (
          <OrbitLogo key={logo.id} logo={logo} onLeft={removeLogo} />
        ))}
      </div>

      <div className="pr-22 sm:pr-28">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 font-mono text-xs font-semibold text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
          {icon}
          {number}
        </div>
        <h3 className="mt-5 text-xl leading-snug font-bold tracking-tight text-balance text-zinc-950 sm:text-2xl dark:text-white">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-pretty text-zinc-600 sm:text-[0.9375rem] dark:text-zinc-400">
          {description}
        </p>
      </div>

      <div
        role="group"
        aria-label={title}
        className="mt-7 flex flex-wrap gap-2.5"
      >
        {skills.map((skill) => (
          <SkillTag
            key={skill}
            name={skill}
            selected={skill === selected}
            onClick={() => selectSkill(skill)}
          />
        ))}
      </div>
    </article>
  );
}

// Keep in step with duration-700 below.
const ORBIT_MS = 700;
const orbitMotion =
  "motion-safe:transition-[rotate] motion-safe:duration-700 motion-safe:ease-in-out";

/**
 * A zero-size pivot on the card's top-right corner. Turning it clockwise carries
 * the logo from the right edge to the diagonal, then out over the top edge.
 * The logo turns the opposite way so it stays upright.
 */
function OrbitLogo({
  logo,
  onLeft,
}: {
  logo: OrbitingLogo;
  onLeft: (id: number) => void;
}) {
  const entering = logo.id > 0;

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (logo.leaving && event.target === event.currentTarget) onLeft(logo.id);
  }

  return (
    <div
      onTransitionEnd={handleTransitionEnd}
      className={cn(
        "absolute top-0 right-0 size-0 motion-reduce:transition-opacity motion-reduce:duration-200",
        orbitMotion,
        entering &&
          "motion-safe:starting:-rotate-90 motion-reduce:starting:opacity-0",
        logo.leaving
          ? "motion-safe:rotate-90 motion-reduce:opacity-0"
          : "motion-safe:rotate-0",
      )}
    >
      <div
        className={cn(
          "absolute top-5.75 right-5.75 size-14 sm:top-7.75 sm:right-7.75 sm:size-20",
          orbitMotion,
          entering && "motion-safe:starting:rotate-90",
          logo.leaving ? "motion-safe:-rotate-90" : "motion-safe:rotate-0",
        )}
      >
        <FloatingLogo name={logo.name} entering={entering} />
      </div>
    </div>
  );
}

/** Drifts up and down once the orbit has settled, and only while on screen. */
function FloatingLogo({ name, entering }: { name: string; entering: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const float = element.animate(
      { transform: ["translateY(0)", "translateY(-5px)"] },
      {
        duration: 2000,
        // On load, a random start keeps the cards from moving in step.
        delay: entering ? ORBIT_MS : Math.random() * 2000,
        direction: "alternate",
        easing: "ease-in-out",
        iterations: Infinity,
      },
    );
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) float.play();
      else float.pause();
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      float.cancel();
    };
  }, [entering]);

  return (
    <div ref={ref} className="size-full drop-shadow-lg">
      <SkillLogo name={name} />
    </div>
  );
}

function SkillTag({
  name,
  selected,
  onClick,
}: {
  name: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-[0.8125rem] font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 sm:min-h-9 dark:focus-visible:outline-primary-400",
        selected
          ? "cursor-default! border-primary-500 bg-primary-50 text-primary-800 dark:bg-primary-500/15 dark:text-primary-200"
          : "border-zinc-200 bg-white text-zinc-800 hover:border-primary-300 hover:bg-primary-50/60 motion-safe:hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-primary-500/50 dark:hover:bg-primary-500/10",
      )}
    >
      <span className="relative size-1.5 shrink-0">
        {selected && (
          <span className="absolute inset-0 animate-ping rounded-full bg-primary-500 [animation-iteration-count:1] motion-reduce:animate-none" />
        )}
        <span className="absolute inset-0 rounded-full bg-primary-600 dark:bg-primary-400" />
      </span>
      {name}
    </button>
  );
}
