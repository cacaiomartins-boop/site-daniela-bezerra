import { useEffect, useState } from "react";
import { MoebiusIntro } from "./Art";

/** Abertura curta: a linha se desenha, o nome aparece, a cortina sobe. */
export default function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const readyAt = reduce ? 1700 : 3000;
    const endAt = reduce ? 2500 : 4200;
    const t1 = window.setTimeout(() => document.documentElement.classList.add("ready"), readyAt);
    const t2 = window.setTimeout(() => {
      document.documentElement.classList.remove("intro-lock");
      setGone(true);
    }, endAt);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="flex flex-col items-center px-6 text-center text-ochre">
        <MoebiusIntro className="w-[min(62vw,22rem)]" />
        <p className="intro-name font-serif text-[clamp(1.9rem,5vw,2.8rem)] leading-none text-ink mt-6">
          Dra. Daniela Bezerra
        </p>
        <p className="intro-sub mt-3 text-[0.75rem] uppercase tracking-[0.34em] text-ink-soft">
          Psicanálise
        </p>
      </div>
    </div>
  );
}
