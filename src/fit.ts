// Encaixe na tela (só no desktop): cada seção cabe inteira em uma tela.
// Em vez de encolher textos isolados, achamos UMA escala global (tamanho da fonte da raiz)
// que faz a seção mais alta caber; assim tudo diminui junto e a harmonia se mantém.

const DESKTOP = "(min-width: 1024px) and (min-height: 480px)";
const MIN_SCALE = 0.55;
const MAX_SCALE = 1.2;

function measure() {
  const root = document.documentElement;
  if (!window.matchMedia(DESKTOP).matches) {
    root.style.fontSize = "";
    return;
  }
  const secs = Array.from(document.querySelectorAll<HTMLElement>(".fit-section"));
  const footer = document.querySelector<HTMLElement>("footer");

  const fits = (s: number) => {
    root.style.fontSize = `${16 * s}px`;
    return secs.every((sec) => {
      const inner = sec.querySelector<HTMLElement>(".fit-inner");
      if (!inner) return true;
      const cs = getComputedStyle(sec);
      const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      const reserve = sec.dataset.reserve === "footer" && footer ? footer.offsetHeight : 0;
      return inner.offsetHeight <= window.innerHeight - reserve - pad + 0.5;
    });
  };

  if (fits(MAX_SCALE)) {
    root.style.fontSize = `${16 * MAX_SCALE}px`;
    return;
  }
  if (!fits(MIN_SCALE)) {
    root.style.fontSize = `${16 * MIN_SCALE}px`;
    return;
  }
  let lo = MIN_SCALE;
  let hi = MAX_SCALE;
  for (let i = 0; i < 9; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) lo = mid;
    else hi = mid;
  }
  root.style.fontSize = `${16 * lo}px`;
}

export function startFit() {
  let t = 0;
  const schedule = () => {
    window.clearTimeout(t);
    t = window.setTimeout(measure, 120);
  };
  measure();
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  document.fonts?.ready.then(measure);
  return () => {
    window.removeEventListener("resize", schedule);
    window.removeEventListener("load", schedule);
    document.documentElement.style.fontSize = "";
  };
}
