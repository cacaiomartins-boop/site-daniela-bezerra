// Desenhos minimalistas feitos por código (traço fino).
// Inspirados em elementos da psicanálise lacaniana: a banda de Moebius, o grafo do desejo e a escada em espiral.

type P = { className?: string; hero?: boolean };

const LOOP =
  "M110 60 C140 20 200 20 200 60 C200 100 140 100 110 60 C80 20 20 20 20 60 C20 100 80 100 110 60 Z";

/** Banda de Moebius / oito deitado: duas linhas, uma mais suave. */
export function Moebius({ className = "", hero }: P) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      className={`${hero ? "draw-hero" : "draw"} ${className}`}
      aria-hidden="true"
    >
      <path d={LOOP} pathLength={1} stroke="currentColor" strokeWidth={0.9} />
      <path
        d={LOOP}
        pathLength={1}
        transform="translate(110 60) rotate(-7) scale(1.05 0.78) translate(-110 -60)"
        stroke="currentColor"
        strokeWidth={0.7}
        opacity={0.5}
        style={{ ["--dd" as string]: "0.35s" }}
      />
    </svg>
  );
}

/** Versão para a abertura (anima por keyframes, não por scroll). */
export function MoebiusIntro({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" fill="none" className={`intro-draw ${className}`} aria-hidden="true">
      <path d={LOOP} pathLength={1} stroke="currentColor" strokeWidth={1.1} />
      <path
        d={LOOP}
        pathLength={1}
        transform="translate(110 60) rotate(-7) scale(1.05 0.78) translate(-110 -60)"
        stroke="currentColor"
        strokeWidth={0.8}
        opacity={0.5}
      />
    </svg>
  );
}

/** Grafo do desejo (Lacan): andar de cima mais aberto, andar de baixo mais estreito, linhas curvas. */
export function Graph({ className = "" }: P) {
  const stroke = "currentColor";
  const sw = 1.5;
  const late = (s: number) => ({ ["--dd" as string]: `${s}s` });
  const label = { fill: "var(--color-ink-soft)", fontFamily: "var(--font-serif)", fontStyle: "italic" } as const;
  const word = { fill: "var(--color-ink-soft)", fontFamily: "var(--font-sans)", fontSize: 13.5, letterSpacing: "0.04em" } as const;
  return (
    <svg viewBox="0 -26 340 372" fill="none" className={`draw ${className}`} aria-hidden="true">
      {/* andar de cima (largo): dois nós e dois arcos */}
      <circle cx={80} cy={72} r={25} pathLength={1} stroke={stroke} strokeWidth={sw} />
      <circle cx={260} cy={72} r={25} pathLength={1} stroke={stroke} strokeWidth={sw} />
      <path d="M260 47 C260 -34 80 -34 80 47" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(0.4)} />
      <path d="M103 62 C112 6 228 6 237 62" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(0.7)} />
      {/* linha do meio: do desejo ao fantasma */}
      <path d="M262 138 L86 138" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(0.9)} />
      {/* descida: as linhas se fecham em direção ao andar de baixo */}
      <path d="M80 97 C80 150 124 148 124 180" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.0)} />
      <path d="M260 97 C260 150 216 148 216 180" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.0)} />
      {/* andar de baixo (estreito) */}
      <circle cx={124} cy={204} r={23} pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.2)} />
      <circle cx={216} cy={204} r={23} pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.2)} />
      <path d="M124 227 L124 270" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.4)} />
      <path d="M216 227 L216 270" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.4)} />
      <path d="M216 270 C216 304 124 304 124 270" pathLength={1} stroke={stroke} strokeWidth={sw} style={late(1.6)} />
      {/* pontas de seta */}
      <g className="fade-late" stroke={stroke} strokeWidth={sw}>
        <path d="M73 38 L80 48 L87 38" />
        <path d="M229 54 L237 62 L239 51" />
        <path d="M96 131 L86 138 L96 145" />
        <path d="M118 171 L124 181 L130 171" />
        <path d="M210 171 L216 181 L222 171" />
        <path d="M118 262 L124 252 L130 262" />
      </g>
      {/* rótulos */}
      <g className="fade-late">
        <text x={80} y={78} textAnchor="middle" fontSize={17} style={label}>S(Ⱥ)</text>
        <text x={260} y={77} textAnchor="middle" fontSize={14} style={label}>$◇D</text>
        <text x={124} y={209} textAnchor="middle" fontSize={17} style={label}>s(A)</text>
        <text x={216} y={210} textAnchor="middle" fontSize={19} style={label}>A</text>
        <text x={150} y={130} textAnchor="middle" fontSize={15} style={label}>$◇a</text>
        <text x={226} y={130} textAnchor="middle" fontSize={16} style={label}>d</text>
        <text x={92} y={282} textAnchor="middle" fontSize={16} style={label}>m</text>
        <text x={248} y={282} textAnchor="middle" fontSize={16} style={label}>i(a)</text>
        <text x={30} y={112} textAnchor="middle" style={word}>Gozo</text>
        <text x={308} y={112} textAnchor="middle" style={word}>Castração</text>
        <text x={44} y={236} textAnchor="middle" style={word}>Significante</text>
        <text x={292} y={236} textAnchor="middle" style={word}>Voz</text>
      </g>
    </svg>
  );
}

/** Escada em espiral, em perspectiva simples. */
export function Stair({ className = "" }: P) {
  const steps = Array.from({ length: 10 }, (_, i) => i);
  return (
    <svg viewBox="0 0 120 270" fill="none" className={`draw ${className}`} aria-hidden="true">
      <path d="M22 10 L22 258" pathLength={1} stroke="currentColor" strokeWidth={0.8} />
      <path d="M98 22 L98 258" pathLength={1} stroke="currentColor" strokeWidth={0.8} style={{ ["--dd" as string]: "0.2s" }} />
      <path d="M60 4 L60 262" pathLength={1} stroke="currentColor" strokeWidth={0.6} opacity={0.5} style={{ ["--dd" as string]: "0.4s" }} />
      {steps.map((i) => {
        const y = 30 + i * 23;
        const w = 38 + (i % 2 === 0 ? 0 : 4);
        return (
          <path
            key={i}
            d={`M${60 - w} ${y} A${w} 11 0 0 0 ${60 + w} ${y}`}
            pathLength={1}
            stroke="currentColor"
            strokeWidth={0.9}
            style={{ ["--dd" as string]: `${0.3 + i * 0.12}s` }}
          />
        );
      })}
    </svg>
  );
}
