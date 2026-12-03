import { useEffect, useState } from "react";
import { clinic, nav, waLink } from "../data/clinic";

function Mark() {
  return (
    <svg viewBox="0 0 220 120" fill="none" className="w-[44px] h-auto text-ochre" aria-hidden="true">
      <path
        d="M110 60 C140 20 200 20 200 60 C200 100 140 100 110 60 C80 20 20 20 20 60 C20 100 80 100 110 60 Z"
        stroke="currentColor"
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-paper/90 backdrop-blur-md border-b border-line/70"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <a href="#topo" className="flex items-center gap-3 no-underline text-ink" aria-label="Início">
          <Mark />
          <span className="leading-tight whitespace-nowrap">
            <span className="block font-serif text-[26px] font-medium">{clinic.shortName}</span>
            <span className="block text-[12px] uppercase tracking-[0.26em] text-ink-soft">
              {clinic.role}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-x-[26px]" aria-label="Principal">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="whitespace-nowrap no-underline transition-colors text-[13.5px] uppercase tracking-[0.14em] text-ink-soft hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex lg:hidden xl:inline-flex">
            <a href={waLink()} className="btn !px-[20px] !py-[10px] !text-[13px]">
              Marcar consulta
            </a>
          </span>
          <button
            type="button"
            className="lg:hidden grid size-11 place-items-center rounded-full border border-line"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden absolute inset-x-0 top-full h-[calc(100svh-76px)] bg-paper px-6 pt-8 overflow-y-auto">
          <nav className="flex flex-col" aria-label="Menu">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-serif text-[1.9rem] text-ink no-underline"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a href={waLink()} onClick={() => setOpen(false)} className="btn mt-8 w-full">
            Marcar primeira consulta
          </a>
        </div>
      )}
    </header>
  );
}
