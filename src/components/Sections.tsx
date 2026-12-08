import { useState } from "react";
import {
  about,
  articles,
  books,
  clinic,
  faq,
  interview,
  pillars,
  steps,
  supervision,
  teaching,
  themes,
  timeline,
  waLink,
} from "../data/clinic";
import { Graph, Moebius } from "./Art";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

/* Curvas suaves entre uma seção e a anterior (em vez de corte reto). */
const WAVE_A = "M0 0H1440V24C1240 62 1010 54 760 32C520 10 250 6 0 46Z";
const WAVE_B = "M0 0H1440V44C1190 8 940 6 700 32C440 62 200 58 0 22Z";

function Wave({ from, flip }: { from: string; flip?: boolean }) {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[3.4rem] w-full lg:block"
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={flip ? WAVE_B : WAVE_A} style={{ fill: `var(--color-${from})` }} />
    </svg>
  );
}

/** Seção que cabe numa tela no desktop (ver fit.ts e .fit-section no CSS). */
function Sec({
  id,
  className = "",
  reserve,
  wave,
  children,
}: {
  id: string;
  className?: string;
  reserve?: "footer";
  wave?: { from: string; flip?: boolean };
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-reserve={reserve} className={`fit-section ${className}`}>
      {wave && <Wave from={wave.from} flip={wave.flip} />}
      <div className="fit-inner relative z-10 w-full">
        <div className="wrap">{children}</div>
      </div>
    </section>
  );
}

/** Composição única das seções: trilho à esquerda (título) e conteúdo à direita, alinhados pelo topo. */
function Split({ rail, children }: { rail: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="split">
      <div className="min-w-0">{rail}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Head({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <p className="reveal eyebrow">{eyebrow}</p>
      <h2 className="reveal h2 mt-4" style={d(0.1)}>
        {title}
      </h2>
      {children && (
        <div className="reveal t-body mt-5 text-ink-soft" style={d(0.2)}>
          {children}
        </div>
      )}
    </div>
  );
}

/* ---------------- A psicanálise ---------------- */
export function Psicanalise() {
  return (
    <Sec id="psicanalise">
      <Split
        rail={
          <>
            <Head eyebrow="A psicanálise" title={<>Uma escuta para o que não cabe em explicações.</>} />
            <div className="mt-8 hidden w-full max-w-[20rem] text-ochre lg:block">
              <Graph className="h-auto w-full" />
            </div>
          </>
        }
      >
        <p className="reveal lead">
          Há sofrimentos que não se resolvem com bons conselhos nem com força de vontade: um sintoma que volta,
          uma angústia sem nome, um jeito de amar ou de se ferir que se repete. A psicanálise parte de outra
          aposta: a de que o que se diz, e o que escapa ao dizer, tem algo a ensinar sobre o desejo de cada um. E o que se revela no que se diz pode modificar definitivamente a posição subjetiva que traz sofrimento.
        </p>
        <blockquote className="reveal mt-6 border-l-2 border-ochre-soft pl-5" style={d(0.15)}>
          <p className="italic-serif text-[1.5rem] leading-snug text-ink">O desejo é o desejo do Outro.</p>
          <footer className="mt-1 t-label uppercase tracking-[0.2em] text-ink-soft">Jacques Lacan</footer>
        </blockquote>
        <div className="mt-9 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <article key={p.title} className="reveal border-t border-line pt-5" style={d(0.1 * i)}>
              <p className="italic-serif t-sm text-ochre">0{i + 1}</p>
              <h3 className="h3 mt-1">{p.title}</h3>
              <p className="mt-2 t-sm text-ink-soft">{p.text}</p>
            </article>
          ))}
        </div>
      </Split>
    </Sec>
  );
}

/* ---------------- O que leva à análise ---------------- */
export function Themes() {
  return (
    <Sec id="demandas" className="bg-paper-2" wave={{ from: "paper" }}>
      <Split
        rail={
          <Head eyebrow="O que leva alguém à análise" title={<>Cada pessoa chega por um caminho próprio.</>}>
            <p>Atendimento de adultos. Se o que traz você não está na lista, não há problema nisso. Nas entrevistas preliminares delinearemos juntos qual é a questão.</p>
          </Head>
        }
      >
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {themes.map((t, i) => (
            <li key={t.title} className="reveal flex gap-4 border-t border-ochre-soft/50 py-5" style={d((i % 2) * 0.08)}>
              <span className="italic-serif t-sm w-7 flex-none pt-1 text-ochre">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="h3">{t.title}</h3>
                <p className="mt-1.5 t-sm text-ink-soft">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Split>
    </Sec>
  );
}

/* ---------------- Sobre ---------------- */
export function About() {
  return (
    <Sec id="sobre" wave={{ from: "paper-2", flip: true }}>
      <Split
        rail={
          <>
            <Head eyebrow="Sobre" title={<>{clinic.name}</>} />
            <div className="reveal mt-9 grid grid-cols-2 gap-x-6 gap-y-7" style={d(0.2)}>
              {about.facts.map((f) => (
                <div key={f.big} className="border-l-2 border-ochre-soft pl-4">
                  <p className="font-serif text-[clamp(1.9rem,2.8vw,2.5rem)] leading-none text-ochre">{f.big}</p>
                  <p className="mt-2 t-sm leading-snug text-ink-soft">{f.small}</p>
                </div>
              ))}
            </div>
          </>
        }
      >
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={`reveal ${i === 0 ? "lead" : "t-body text-ink-soft"}`} style={d(0.1 * i)}>
              {p}
            </p>
          ))}
        </div>
      </Split>
    </Sec>
  );
}

/* ---------------- Trajetória ---------------- */
export function Trajectory() {
  return (
    <Sec id="trajetoria" className="bg-paper-2" wave={{ from: "paper" }}>
      <Split
        rail={
          <>
            <Head eyebrow="Trajetória" title={<>Clínica, saúde pública e pesquisa.</>} />
            <div className="reveal mt-8" style={d(0.25)}>
              <p className="t-label uppercase tracking-[0.2em] text-ochre">Docência</p>
              <ul className="mt-3 space-y-2 t-sm text-ink-soft">
                {teaching.map((t) => (
                  <li key={t} className="border-l-2 border-ochre-soft pl-3">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal mt-6" style={d(0.3)}>
              <p className="t-label uppercase tracking-[0.2em] text-ochre">{supervision.label}</p>
              <p className="mt-3 border-l-2 border-ochre-soft pl-3 t-sm text-ink-soft">{supervision.text}</p>
            </div>
          </>
        }
      >
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {timeline.map((t, i) => (
            <li key={t.year} className="reveal relative border-t border-ochre-soft/50 pb-5 pt-5" style={d(0.05 * i)}>
              <span
                className="absolute -top-[0.4rem] left-0 size-[0.8rem] rounded-full border border-ochre-soft bg-paper-2"
                aria-hidden="true"
              />
              <p className="italic-serif text-[1.3rem] leading-none text-ochre">{t.year}</p>
              <p className="mt-2 t-sm text-ink-soft">{t.text}</p>
            </li>
          ))}
        </ol>
      </Split>
    </Sec>
  );
}

/* ---------------- Publicações ---------------- */
export function Publications() {
  return (
    <Sec id="publicacoes" wave={{ from: "paper-2", flip: true }}>
      <Split
        rail={
          <>
            <Head eyebrow="Publicações" title={<>Livros e artigos.</>} />
            <div className="mt-8 grid gap-4">
              {books.map((b, i) => (
                <article
                  key={b.title}
                  className="reveal card-line relative overflow-hidden p-5 pl-7"
                  style={d(0.1 * i)}
                >
                  <span className="absolute inset-y-0 left-0 w-1.5 bg-navy/90" aria-hidden="true" />
                  <p className="t-label uppercase tracking-[0.2em] text-ochre">Livro · {b.meta}</p>
                  <h3 className="mt-1 font-serif text-[1.4rem] font-medium leading-tight">{b.title}</h3>
                  <p className="italic-serif mt-1 t-sm text-ink-soft">{b.subtitle}</p>
                </article>
              ))}
            </div>
          </>
        }
      >
        <p className="reveal eyebrow">Artigos selecionados</p>
        <ul className="mt-4">
          {articles.map((a, i) => (
            <li
              key={a.title}
              className="reveal grid gap-4 border-t border-line py-4 sm:grid-cols-[3.5rem_1fr] lg:py-2"
              style={d(0.04 * i)}
            >
              <span className="italic-serif text-[1.15rem] text-ochre">{a.year}</span>
              <div>
                <p className="font-serif t-art leading-snug">
                  {a.url ? (
                    <a href={a.url} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                      {a.title}
                    </a>
                  ) : (
                    a.title
                  )}
                </p>
                <p className="mt-0.5 t-label text-ink-soft">{a.venue}</p>
              </div>
            </li>
          ))}
          <li className="border-t border-line" />
        </ul>
        <div className="reveal mt-5 grid gap-x-8 gap-y-3 rounded-[1.25rem] bg-paper-2 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-end" style={d(0.1)}>
          <div>
            <p className="t-label uppercase tracking-[0.2em] text-ochre">{interview.label}</p>
            <p className="mt-0.5 font-serif text-[1.15rem] leading-snug">{interview.title}</p>
            <p className="mt-1 t-label text-ink-soft">
              {interview.meta} ·{" "}
              <a href={interview.url} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                Assistir
              </a>
            </p>
          </div>
          <a
            href={clinic.curriculumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line justify-self-start t-label uppercase tracking-[0.16em] text-ink"
          >
            Currículo completo
          </a>
        </div>
      </Split>
    </Sec>
  );
}

/* ---------------- Consultório ---------------- */
export function Office() {
  const a = clinic.address;
  return (
    <Sec id="consultorio" className="bg-paper-2" wave={{ from: "paper" }}>
      <Split
        rail={
          <>
            <Head eyebrow="O consultório" title={<>Um lugar reservado, em Icaraí.</>}>
              <p>Um espaço acolhedor, pensado para que se possa falar com liberdade. Atendo também online.</p>
            </Head>
            <dl className="reveal mt-7 space-y-5" style={d(0.2)}>
              <div className="border-l-2 border-ochre-soft pl-4">
                <dt className="t-label uppercase tracking-[0.2em] text-ochre">Endereço</dt>
                <dd className="mt-1 t-sm text-ink-soft">
                  {a.street}
                  <br />
                  {a.district}, {a.city} – {a.state} · CEP {a.cep}
                </dd>
              </div>
              <div className="border-l-2 border-ochre-soft pl-4">
                <dt className="t-label uppercase tracking-[0.2em] text-ochre">Atendimento</dt>
                <dd className="mt-1 t-sm text-ink-soft">Adultos, presencial e online, com hora marcada. Particular.</dd>
              </div>
            </dl>
            <a
              href={clinic.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal link-line mt-6 inline-block t-label uppercase tracking-[0.16em] text-ink"
              style={d(0.3)}
            >
              Ver no mapa
            </a>
          </>
        }
      >
        <div className="grid items-stretch gap-8 sm:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal relative mx-auto w-full max-w-[18rem] sm:max-w-none">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[1.5rem] border border-ochre-soft"
              aria-hidden="true"
            />
            <div className="relative h-full min-h-[18rem] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-paper">
              <img
                src="/img/consultorio.png"
                alt="Consultório: divã com manta azul, poltrona e abajur de pé ao fundo"
                className="absolute inset-0 h-full w-full object-cover object-[40%_60%]"
                width={512}
                height={510}
                loading="lazy"
              />
            </div>
          </div>
          <ol className="flex flex-col justify-between gap-5">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal border-t border-ochre-soft/60 pt-4" style={d(0.1 * i)}>
                <p className="italic-serif t-sm text-ochre">0{i + 1}</p>
                <h3 className="mt-0.5 font-serif text-[1.3rem] font-medium leading-tight">{s.title}</h3>
                <p className="mt-1.5 t-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Split>
    </Sec>
  );
}

/* ---------------- Dúvidas ---------------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Sec id="duvidas" wave={{ from: "paper-2", flip: true }}>
      <Split
        rail={
          <Head eyebrow="Dúvidas" title={<>Perguntas frequentes.</>}>
            <p>Se a sua dúvida não estiver aqui, pode perguntar na primeira consulta.</p>
          </Head>
        }
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            {faq.map((f, i) => (
              <div key={f.q} className="reveal border-t border-line last:border-b" style={d(0.04 * i)}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={open === i}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 py-4 text-left"
                >
                  <span className={`font-serif text-[1.25rem] leading-snug transition-colors ${open === i ? "text-ochre" : "text-ink"}`}>
                    {f.q}
                  </span>
                  <span
                    className={`size-2.5 flex-none rounded-full border border-ochre-soft transition-colors ${open === i ? "bg-ochre" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {open === i && <p className="pb-5 pr-6 t-sm text-ink-soft lg:hidden">{f.a}</p>}
              </div>
            ))}
          </div>
          {/* painel da resposta (desktop): todas empilhadas na mesma célula, a altura é a da maior */}
          <div className="reveal card-line hidden grid-cols-1 content-center p-7 lg:grid" style={d(0.2)} aria-live="polite">
            {faq.map((f, i) => (
              <div
                key={f.q}
                className={`col-start-1 row-start-1 self-center transition-opacity duration-500 ${open === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
                aria-hidden={open !== i}
              >
                <p className="italic-serif text-[1.25rem] leading-snug text-ochre">{f.q}</p>
                <p className="mt-3 t-body text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Split>
    </Sec>
  );
}

/* ---------------- Contato ---------------- */
export function Contact() {
  const a = clinic.address;
  return (
    <Sec id="contato" reserve="footer" className="overflow-hidden bg-navy text-paper" wave={{ from: "paper" }}>
      <Moebius className="pointer-events-none absolute -right-44 top-[58%] -z-0 w-[38rem] max-w-none -translate-y-1/2 text-ochre-soft opacity-20" />
      <Split
        rail={
          <div>
            <p className="reveal eyebrow !text-ochre-soft">Contato</p>
            <h2 className="reveal h2 mt-4 !text-paper" style={d(0.1)}>
              Vamos conversar?
            </h2>
          </div>
        }
      >
        <p className="reveal lead !text-paper/85" style={d(0.15)}>
          Para marcar a primeira consulta, presencial em Icaraí ou online, ou para tirar uma dúvida, escreva pelo
          WhatsApp.
        </p>
        <div className="reveal mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={d(0.25)}>
          {clinic.whatsapp ? (
            <a href={waLink()} className="btn btn-light" target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp
            </a>
          ) : (
            <span className="rounded-full border border-dashed border-paper/50 px-6 py-3 t-label uppercase tracking-[0.16em] text-paper/80">
              WhatsApp: número a confirmar
            </span>
          )}
          <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" className="link-line t-sm text-paper/90">
            {clinic.instagramHandle}
          </a>
        </div>
        <p className="reveal mt-10 border-t border-paper/20 pt-5 t-sm text-paper/70" style={d(0.35)}>
          {a.street} · {a.district}, {a.city} – {a.state} · CEP {a.cep}
        </p>
      </Split>
    </Sec>
  );
}
