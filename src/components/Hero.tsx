import { clinic, waLink } from "../data/clinic";
import { Moebius } from "./Art";

export default function Hero() {
  return (
    <section id="topo" className="fit-section is-hero overflow-hidden">
      <div className="fit-inner wrap grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="min-w-0">
          <p className="hero-in eyebrow !tracking-[0.12em]" style={{ ["--d" as string]: "0s" }}>
            Psicanalista membro do Laço Analítico / Escola de Psicanálise
          </p>
          <h1 className="hero-in h1 mt-6" style={{ ["--d" as string]: "0.12s" }}>
            Escutar o que em você <em className="italic-serif text-ochre">insiste</em> em se repetir.
          </h1>
          <p className="hero-in lead mt-7 max-w-[34rem]" style={{ ["--d" as string]: "0.26s" }}>
            Consultório de psicanálise para adultos em {clinic.address.district}, {clinic.address.city}, e também online.
            Um espaço de escuta, no tempo de cada um, onde o que dói encontra palavra.
          </p>
          <div className="hero-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ ["--d" as string]: "0.4s" }}>
            <a href={waLink()} className="btn">
              Marcar uma primeira consulta
            </a>
            <a href="#psicanalise" className="link-line t-label uppercase tracking-[0.16em] text-ink-soft">
              Conhecer o trabalho
            </a>
          </div>
          <p className="hero-in mt-12 border-t border-line pt-5 t-sm text-ink-soft max-w-[34rem]" style={{ ["--d" as string]: "0.55s" }}>
            Doutora em Psicanálise (UERJ) · Pós-doutorado pela USP · {clinic.crp}
          </p>
        </div>

        <div className="hero-in relative mx-auto w-full max-w-[26rem] lg:max-w-none lg:w-[min(100%,calc((100svh-190px)*0.8))] lg:justify-self-end" style={{ ["--d" as string]: "0.3s" }}>
          {/* arco de contorno atrás da foto */}
          <div
            className="absolute inset-0 -translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2rem] border border-ochre-soft/70"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-paper-2">
            <img
              src="/img/daniela.webp"
              alt="Daniela Bezerra, psicanalista, sentada com a mão apoiada no queixo"
              className="h-full w-full object-cover object-[50%_20%]"
              width={1080}
              height={1295}
              fetchPriority="high"
            />
          </div>
          <Moebius
            hero
            className="absolute -left-10 -bottom-9 w-40 sm:w-52 text-ochre-soft drop-shadow-[0_0_14px_var(--color-paper)]"
          />
        </div>
      </div>
    </section>
  );
}
