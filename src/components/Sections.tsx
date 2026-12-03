import {
  about,
  articles,
  books,
  clinic,
  course,
  faq,
  pillars,
  steps,
  teaching,
  themes,
  timeline,
  waLink,
} from "../data/clinic";
import { Graph, Moebius, Stair } from "./Art";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

function Head({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="max-w-[44rem]">
      <p className="reveal eyebrow">{eyebrow}</p>
      <h2 className="reveal h2 mt-5" style={d(0.1)}>
        {title}
      </h2>
      {children && (
        <div className="reveal lead mt-6" style={d(0.2)}>
          {children}
        </div>
      )}
    </div>
  );
}

/* ---------------- A psicanálise ---------------- */
export function Psicanalise() {
  return (
    <section id="psicanalise" className="section">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Head eyebrow="A psicanálise" title={<>Uma escuta para o que não cabe em explicações.</>}>
              <p>
                Há sofrimentos que não se resolvem com bons conselhos nem com força de vontade: um sintoma
                que volta, uma angústia sem nome, um jeito de amar ou de se ferir que se repete. A psicanálise
                parte de outra aposta: a de que o que se diz, e o que escapa ao dizer, tem algo a ensinar
                sobre o desejo de cada um.
              </p>
            </Head>
            <blockquote className="reveal mt-10 border-l border-ochre-soft pl-6" style={d(0.3)}>
              <p className="italic-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-snug text-ink">
                O desejo é o desejo do Outro.
              </p>
              <footer className="mt-2 text-[0.8125rem] uppercase tracking-[0.2em] text-ink-soft">Jacques Lacan</footer>
            </blockquote>
          </div>
          <div className="mx-auto w-full max-w-[22rem] text-ochre-soft lg:max-w-[26rem]">
            <Graph className="w-full h-auto" />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-24">
          {pillars.map((p, i) => (
            <article key={p.title} className="reveal card-line p-8" style={d(0.1 * i)}>
              <p className="italic-serif text-[1.1rem] text-ochre">0{i + 1}</p>
              <h3 className="h3 mt-3">{p.title}</h3>
              <p className="mt-3 text-ink-soft">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- O que leva à análise ---------------- */
export function Themes() {
  return (
    <section id="demandas" className="section bg-paper-2/60">
      <div className="wrap">
        <Head eyebrow="O que leva alguém à análise" title={<>Cada pessoa chega por um caminho próprio.</>}>
          <p>Alguns dos motivos que mais costumam trazer alguém ao consultório:</p>
        </Head>
        <ul className="mt-14 grid gap-x-14 sm:grid-cols-2">
          {themes.map((t, i) => (
            <li key={t.title} className="reveal flex gap-5 border-t border-line py-7" style={d((i % 2) * 0.1)}>
              <span className="italic-serif w-8 flex-none text-[1.15rem] text-ochre">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="h3">{t.title}</h3>
                <p className="mt-2 text-ink-soft">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="reveal mt-10 border-t border-line pt-6 text-[0.9375rem] text-ink-soft">
          Atendimento de adultos. Se o que traz você não está na lista, a conversa inicial serve também para isso.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Sobre ---------------- */
export function About() {
  return (
    <section id="sobre" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <p className="reveal eyebrow">Sobre</p>
          <h2 className="reveal h2 mt-5" style={d(0.1)}>
            {clinic.name}
          </h2>
          <div className="mt-8 space-y-6 text-[1.1875rem] text-ink-soft">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="reveal" style={d(0.1)}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="reveal relative" style={d(0.15)}>
          <div className="card-line grid grid-cols-2 gap-x-6 gap-y-9 p-8 sm:p-10">
            {about.facts.map((f) => (
              <div key={f.big}>
                <p className="font-serif text-[clamp(2.4rem,4vw,3.2rem)] leading-none text-ochre">{f.big}</p>
                <p className="mt-2 text-[0.9375rem] leading-snug text-ink-soft">{f.small}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-10 hidden w-24 text-ochre-soft lg:block">
            <Stair className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trajetória ---------------- */
export function Trajectory() {
  return (
    <section id="trajetoria" className="section bg-paper-2/60">
      <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Head eyebrow="Trajetória" title={<>Clínica, saúde pública e pesquisa.</>}>
            <p>Um percurso que passa pelo hospital, pelo CAPS, pela universidade e pelo consultório.</p>
          </Head>
          <div className="reveal mt-10 hidden max-w-[22rem] lg:block" style={d(0.3)}>
            <p className="text-[0.8125rem] uppercase tracking-[0.2em] text-ochre">Docência</p>
            <ul className="mt-3 space-y-2 text-[0.9875rem] leading-snug text-ink-soft">
              {teaching.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="relative">
          <span className="absolute left-[0.45rem] top-2 bottom-2 w-px bg-line sm:left-[7.2rem]" aria-hidden="true" />
          {timeline.map((t, i) => (
            <li
              key={t.year + i}
              className="reveal relative grid gap-1 pb-9 pl-8 sm:grid-cols-[6.4rem_1fr] sm:gap-9 sm:pl-0"
              style={d(0.04 * i)}
            >
              <span className="italic-serif text-[1.25rem] leading-none text-ochre sm:pt-1 sm:text-right">{t.year}</span>
              <span className="absolute left-0 top-[0.35rem] size-[0.95rem] rounded-full border border-ochre-soft bg-paper sm:left-[6.7rem]" aria-hidden="true" />
              <p className="text-[1.0625rem] leading-relaxed text-ink-soft sm:pl-4">{t.text}</p>
            </li>
          ))}
        </ol>

        <div className="reveal lg:hidden" style={d(0.1)}>
          <p className="text-[0.8125rem] uppercase tracking-[0.2em] text-ochre">Docência</p>
          <ul className="mt-3 space-y-2 text-[0.9875rem] leading-snug text-ink-soft">
            {teaching.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Publicações ---------------- */
export function Publications() {
  return (
    <section id="publicacoes" className="section">
      <div className="wrap">
        <Head eyebrow="Publicações" title={<>Livros e artigos.</>}>
          <p>Uma parte da produção em psicanálise, saúde mental e drogas.</p>
        </Head>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {books.map((b, i) => (
            <article
              key={b.title}
              className="reveal card-line relative flex min-h-[15rem] flex-col justify-between overflow-hidden p-8 sm:p-10"
              style={d(0.1 * i)}
            >
              <span className="absolute inset-y-0 left-0 w-2 bg-navy/90" aria-hidden="true" />
              <div className="pl-3">
                <p className="text-[0.75rem] uppercase tracking-[0.22em] text-ochre">Livro</p>
                <h3 className="font-serif text-[clamp(1.7rem,2.6vw,2.2rem)] font-medium leading-tight mt-3">{b.title}</h3>
                <p className="italic-serif mt-2 text-[1.2rem] leading-snug text-ink-soft">{b.subtitle}</p>
              </div>
              <p className="mt-8 pl-3 text-[0.9375rem] text-ink-soft">{b.meta}</p>
            </article>
          ))}
        </div>

        <h3 className="reveal h3 mt-20">Artigos selecionados</h3>
        <ul className="mt-6">
          {articles.map((a, i) => (
            <li
              key={a.title}
              className="reveal grid gap-1 border-t border-line py-6 sm:grid-cols-[5rem_1fr] sm:gap-8"
              style={d(0.03 * i)}
            >
              <span className="italic-serif text-[1.2rem] text-ochre">{a.year}</span>
              <div>
                <p className="font-serif text-[1.35rem] leading-snug">{a.title}</p>
                <p className="mt-1 text-[0.9375rem] text-ink-soft">{a.venue}</p>
              </div>
            </li>
          ))}
          <li className="border-t border-line" />
        </ul>

        <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[1.25rem] bg-paper-2 px-8 py-7">
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.22em] text-ochre">{course.label}</p>
            <p className="font-serif text-[1.5rem] leading-snug mt-1">{course.title}</p>
          </div>
          <a href={clinic.curriculumUrl} target="_blank" rel="noopener noreferrer" className="link-line text-[0.8125rem] uppercase tracking-[0.16em] text-ink">
            Ver o currículo completo
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Consultório ---------------- */
export function Office() {
  const a = clinic.address;
  return (
    <section id="consultorio" className="section bg-paper-2/60">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="reveal relative mx-auto w-full max-w-[24rem] lg:max-w-none">
          <div
            className="absolute inset-0 -translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[1.5rem] border border-ochre-soft/70"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-paper-2">
            <img
              src="/img/consultorio.png"
              alt="Consultório: divã com manta azul, poltrona e abajur de pé ao fundo"
              className="h-full w-full object-cover object-[40%_60%]"
              width={512}
              height={510}
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <Head eyebrow="O consultório" title={<>Um lugar reservado, no Icaraí.</>}>
            <p>Um espaço silencioso e acolhedor, pensado para que se possa falar com liberdade.</p>
          </Head>
          <dl className="reveal mt-9 grid gap-6 text-[1.0625rem] sm:grid-cols-2" style={d(0.2)}>
            <div>
              <dt className="text-[0.75rem] uppercase tracking-[0.22em] text-ochre">Endereço</dt>
              <dd className="mt-1 text-ink-soft">
                {a.street}
                <br />
                {a.district}, {a.city} – {a.state}
                <br />
                CEP {a.cep}
              </dd>
            </div>
            <div>
              <dt className="text-[0.75rem] uppercase tracking-[0.22em] text-ochre">Atendimento</dt>
              <dd className="mt-1 text-ink-soft">
                Adultos, presencial, com hora marcada. Atendimento particular.
              </dd>
            </div>
          </dl>
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal link-line mt-8 inline-block text-[0.8125rem] uppercase tracking-[0.16em] text-ink"
            style={d(0.3)}
          >
            Ver no mapa
          </a>

          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal border-t border-ochre-soft/60 pt-5" style={d(0.1 * i)}>
                <p className="italic-serif text-[1.1rem] text-ochre">0{i + 1}</p>
                <h3 className="mt-1 font-serif text-[1.35rem] font-medium leading-tight">{s.title}</h3>
                <p className="mt-2 text-[0.9875rem] leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Dúvidas ---------------- */
export function Faq() {
  return (
    <section id="duvidas" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Head eyebrow="Dúvidas" title={<>Perguntas frequentes.</>}>
            <p>Se a sua dúvida não estiver aqui, pode perguntar na primeira conversa.</p>
          </Head>
        </div>
        <div className="faq">
          {faq.map((f, i) => (
            <details key={f.q} className="reveal group border-t border-line last:border-b" style={d(0.04 * i)}>
              <summary className="flex items-center justify-between gap-6 py-6">
                <span className="font-serif text-[1.45rem] leading-snug">{f.q}</span>
                <span className="plus" aria-hidden="true" />
              </summary>
              <p className="max-w-[40rem] pb-7 pr-10 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contato ---------------- */
export function Contact() {
  const a = clinic.address;
  return (
    <section id="contato" className="relative overflow-hidden bg-navy text-paper">
      <Moebius className="pointer-events-none absolute -right-20 top-1/2 w-[34rem] max-w-none -translate-y-1/2 text-ochre-soft opacity-25" />
      <div className="wrap section relative">
        <div className="max-w-[40rem]">
          <p className="reveal eyebrow !text-ochre-soft">Contato</p>
          <h2 className="reveal h2 mt-5 !text-paper" style={d(0.1)}>
            Vamos conversar?
          </h2>
          <p className="reveal mt-6 text-[1.2rem] text-paper/80" style={d(0.2)}>
            Para agendar o primeiro encontro ou tirar uma dúvida, escreva pelo WhatsApp. Respondo assim que possível.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={d(0.3)}>
            {clinic.whatsapp ? (
              <a href={waLink()} className="btn btn-light" target="_blank" rel="noopener noreferrer">
                Chamar no WhatsApp
              </a>
            ) : (
              <span className="rounded-full border border-dashed border-paper/50 px-6 py-3 text-[0.8125rem] uppercase tracking-[0.16em] text-paper/80">
                WhatsApp: número a confirmar
              </span>
            )}
            <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" className="link-line text-[0.9375rem] text-paper/90">
              {clinic.instagramHandle}
            </a>
          </div>
          <p className="reveal mt-14 border-t border-paper/20 pt-6 text-[0.9875rem] leading-relaxed text-paper/70" style={d(0.35)}>
            {a.street} · {a.district}, {a.city} – {a.state} · CEP {a.cep}
          </p>
        </div>
      </div>
    </section>
  );
}
