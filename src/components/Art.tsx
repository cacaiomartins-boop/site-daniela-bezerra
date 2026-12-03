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

/** Grafo do desejo, bem simplificado: quatro nós, dois arcos e o caminho de volta. */
export function Graph({ className = "" }: P) {
  const stroke = "currentColor";
  const sw = 1;
  const label = { fill: "currentColor", fontFamily: "var(--font-serif)", fontStyle: "italic" } as const;
  return (
    <svg viewBox="0 0 320 310" fill="none" className={`draw ${className}`} aria-hidden="true">
      {/* nós */}
      <circle cx={70} cy={72} r={20} pathLength={1} stroke={stroke} strokeWidth={sw} />
      <circle cx={250} cy={72} r={20} pathLength={1} stroke={stroke} strokeWidth={sw} />
      <circle cx={70} cy={180} r={20} pathLength={1} stroke={stroke} strokeWidth={sw} />
      <circle cx={250} cy={180} r={20} pathLength={1} stroke={stroke} strokeWidth={sw} />
      {/* arcos superiores */}
      <path d="M250 52 C250 -12 70 -12 70 52" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "0.4s" }} />
      <path d="M86 58 C98 14 222 14 234 58" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "0.7s" }} />
      {/* verticais */}
      <path d="M70 92 L70 160" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "0.9s" }} />
      <path d="M250 92 L250 160" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "0.9s" }} />
      <path d="M70 200 L70 272" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "1.1s" }} />
      <path d="M250 200 L250 272" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "1.1s" }} />
      {/* retorno inferior */}
      <path d="M250 240 C250 222 232 218 212 218 L108 218 C88 218 70 222 70 240" pathLength={1} stroke={stroke} strokeWidth={sw} style={{ ["--dd" as string]: "1.4s" }} />
      {/* pontas de seta */}
      <g className="fade-late" stroke={stroke} strokeWidth={sw}>
        <path d="M65 46 L70 54 L75 46" />
        <path d="M229 52 L236 60 L240 51" />
        <path d="M65 153 L70 161 L75 153" />
        <path d="M245 153 L250 161 L255 153" />
        <path d="M65 265 L70 273 L75 265" />
        <path d="M164 213 L156 218 L164 223" />
      </g>
      {/* rótulos */}
      <g className="fade-late">
        <text x={70} y={77} textAnchor="middle" fontSize={15} style={label}>S(A)</text>
        <text x={250} y={76} textAnchor="middle" fontSize={12} style={label}>$◇D</text>
        <text x={70} y={185} textAnchor="middle" fontSize={15} style={label}>s(A)</text>
        <text x={250} y={185} textAnchor="middle" fontSize={17} style={label}>A</text>
        <text x={70} y={297} textAnchor="middle" fontSize={15} style={label}>I(A)</text>
        <text x={250} y={297} textAnchor="middle" fontSize={16} style={label}>$</text>
        <text x={42} y={236} textAnchor="middle" fontSize={14} style={label}>m</text>
        <text x={282} y={236} textAnchor="middle" fontSize={14} style={label}>i(a)</text>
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
