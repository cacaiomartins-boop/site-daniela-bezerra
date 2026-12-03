// Todos os textos, links e dados do site ficam aqui.
// Para trocar telefone, endereço ou textos, edite só este arquivo.

export const clinic = {
  name: "Daniela Santos Bezerra",
  shortName: "Daniela Bezerra",
  role: "Psicanalista",
  // Número com DDI e DDD, só dígitos. Ex.: "5521999999999". PENDENTE: confirmar com a Daniela.
  whatsapp: "",
  whatsappMessage:
    "Olá, Daniela! Vim pelo seu site e gostaria de agendar uma conversa.",
  crp: "CRP 05/74758", // fonte: página de docentes da Casa Plural. Confirmar com ela.
  instagramHandle: "@psicanalistadanielabezerra",
  instagram: "https://www.instagram.com/psicanalistadanielabezerra/",
  address: {
    street: "Rua Ator Paulo Gustavo, 383 — sala 801",
    district: "Icaraí",
    city: "Niterói",
    state: "RJ",
    cep: "24230-064",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Ator+Paulo+Gustavo+383+Icara%C3%AD+Niter%C3%B3i",
  curriculumUrl: "https://www.escavador.com/sobre/1662945/daniela-santos-bezerra",
  siteUrl: "", // preencher quando o domínio existir
};

export function waLink(extra?: string) {
  if (!clinic.whatsapp) return "#contato";
  const text = encodeURIComponent(extra ?? clinic.whatsappMessage);
  return `https://wa.me/${clinic.whatsapp}?text=${text}`;
}

export const nav = [
  { href: "#psicanalise", label: "Psicanálise" },
  { href: "#sobre", label: "Sobre" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#publicacoes", label: "Publicações" },
  { href: "#consultorio", label: "Consultório" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const pillars = [
  {
    title: "Escuta",
    text: "Aqui você fala livremente, sem roteiro. A atenção está no que se repete, no que tropeça, no que surpreende o próprio dizer.",
  },
  {
    title: "Tempo",
    text: "Não há pressa nem fórmula. A duração e a frequência dos encontros são construídas a cada caso, ao longo do trabalho.",
  },
  {
    title: "Sigilo e ética",
    text: "O que é dito no consultório permanece no consultório. Uma relação de confiança, conduzida com rigor ético e discrição.",
  },
];

export const themes = [
  {
    title: "Angústia e ansiedade",
    text: "Aflição sem causa clara, crises de pânico, a sensação de viver em estado de alerta.",
  },
  {
    title: "Tristeza e depressão",
    text: "Desânimo, perda de interesse, a impressão de que a vida perdeu o sabor.",
  },
  {
    title: "Compulsões",
    text: "Comida, álcool, outras drogas: quando o “não consigo parar” faz sofrer.",
  },
  {
    title: "Alimentação e corpo",
    text: "A relação com a comida, com o peso e com a imagem do próprio corpo.",
  },
  {
    title: "O corpo que adoece",
    text: "Dores e sintomas físicos em que algo da própria história também fala.",
  },
  {
    title: "Lutos e experiências difíceis",
    text: "Perdas, violências e acontecimentos que seguem presentes muito depois de terem passado.",
  },
  {
    title: "Relações e amor",
    text: "Repetições nos vínculos, dificuldade de amar, de sustentar um laço ou de se separar.",
  },
  {
    title: "Impasses e escolhas",
    text: "Não saber o que se quer, sentir-se parado ou percorrer sempre o mesmo caminho.",
  },
];

export const about = {
  paragraphs: [
    "Sou psicanalista e psicóloga, doutora em Psicanálise pela UERJ, com pós-doutorado pelo Instituto de Psicologia da USP e estágio na Université Sorbonne Paris Nord. Sigo a orientação da psicanálise lacaniana e sou membro do Laço Analítico Escola de Psicanálise, onde me formo desde 2001.",
    "Minha formação se fez também fora do consultório. Por mais de vinte anos trabalhei na saúde mental pública (SUS), em hospital geral, em internação psiquiátrica e em CAPS, escutando pessoas em sofrimento grave, em psicose e em uso de drogas. Essa experiência marca a minha clínica: uma escuta que não se assusta com o que é difícil de ouvir.",
    "Hoje, em Niterói, divido o consultório com a docência na graduação em Psicologia e com a pesquisa e a escrita: sou autora de dois livros e de artigos sobre clínica psicanalítica, saúde mental e drogas.",
  ],
  facts: [
    { big: "2001", small: "início da formação psicanalítica no Laço Analítico" },
    { big: "+20", small: "anos na saúde mental pública (SUS)" },
    { big: "2", small: "livros publicados" },
    { big: "USP", small: "pós-doutorado, com estágio na Sorbonne Paris Nord" },
  ],
};

export const timeline = [
  { year: "1997", text: "Graduação em Psicologia, UNESP (Assis)." },
  {
    year: "1998",
    text: "Especialização em Psicologia Hospitalar, Hospital das Clínicas da Faculdade de Medicina da USP.",
  },
  {
    year: "2001",
    text: "Início da formação no Laço Analítico Escola de Psicanálise e dos atendimentos em consultório.",
  },
  {
    year: "2001 – 2023",
    text: "Saúde mental pública em Mato Grosso: hospital geral, CAPS e internação psiquiátrica; responsável técnica de unidades e da política estadual sobre álcool e outras drogas.",
  },
  { year: "2008", text: "Mestrado em Psicanálise, UERJ." },
  {
    year: "2013",
    text: "Publica O lugar da Clínica na Reforma Psiquiátrica Brasileira (Editora CRV).",
  },
  { year: "2018", text: "Doutorado em Psicanálise, UERJ." },
  {
    year: "2021",
    text: "Publica Sem a droga, a compulsão (Benjamin Editorial).",
  },
  {
    year: "2023",
    text: "Pós-doutorado no Instituto de Psicologia da USP, com estágio na Université Sorbonne Paris Nord. Passa a atender em Niterói e a lecionar na graduação em Psicologia das Faculdades Integradas Maria Thereza.",
  },
];

export const teaching = [
  "Graduação em Psicologia — Faculdades Integradas Maria Thereza (Niterói)",
  "Pós-graduação em Psicanálise: teoria e práxis — Universidade de Vassouras",
  "Pós-graduação em Psicanálise e Saúde Mental — UNIC (Cuiabá)",
  "Especialização em Saúde Mental e Atenção Psicossocial — Escola de Saúde Pública de Mato Grosso",
];

export const books = [
  {
    title: "Sem a droga, a compulsão",
    subtitle: "A clínica psicanalítica no contexto de guerra às drogas",
    meta: "Benjamin Editorial · 2021",
  },
  {
    title: "O lugar da Clínica na Reforma Psiquiátrica Brasileira",
    subtitle: "Política e Psicanálise oito anos após a Lei 10.216",
    meta: "Editora CRV · 2013 · 162 p.",
  },
];

export const articles = [
  {
    year: "2024",
    title:
      "Contemporary Slave Labor and Subjectivity: Psychosocial Perspectives on the Enslaved’s Narratives",
    venue: "Psicologia: Ciência e Profissão (coautoria)",
  },
  {
    year: "2020",
    title: "Do supereu antitético ao falo: o lugar da droga em sujeitos neuróticos",
    venue: "Revista Latinoamericana de Psicopatologia Fundamental",
  },
  {
    year: "2019",
    title: "O psicanalista na rede de atenção psicossocial de Mato Grosso",
    venue: "Estudos Contemporâneos da Subjetividade (coautoria)",
  },
  {
    year: "2016",
    title: "Política brasileira sobre drogas: segregação e clínica em Mato Grosso",
    venue: "Estudos Contemporâneos da Subjetividade (coautoria)",
  },
  {
    year: "2009",
    title:
      "A transferência como articuladora entre a clínica e a política nos serviços de atenção psicossocial",
    venue: "Revista Latinoamericana de Psicopatologia Fundamental (coautoria)",
  },
  {
    year: "2003",
    title: "O desejo e a fragilidade do corpo",
    venue: "Psicologia Hospitalar",
  },
];

export const course = {
  label: "Curso livre",
  title: "Clínica das Compulsões: escuta e intervenção psicanalítica",
};

export const steps = [
  {
    title: "Uma primeira conversa",
    text: "Você escreve pelo WhatsApp e combinamos um horário para o primeiro encontro.",
  },
  {
    title: "Os primeiros encontros",
    text: "Servem para você falar do que o traz e para verificarmos juntos se a análise é o caminho.",
  },
  {
    title: "O trabalho",
    text: "Seguimos no ritmo de cada um: frequência e duração são combinadas ao longo do percurso.",
  },
];

export const faq = [
  {
    q: "Como é o primeiro encontro?",
    a: "É uma conversa. Você conta o que o traz, no seu tempo, e eu escuto. Ao final, vemos juntos se faz sentido começar uma análise e como seria o trabalho.",
  },
  {
    q: "Quanto tempo dura uma análise e com que frequência são as sessões?",
    a: "Não há um prazo definido de antemão. Depende do que cada pessoa busca e do que vai se descobrindo pelo caminho: alguns trabalhos são mais breves, outros se estendem por anos. A frequência dos encontros é combinada caso a caso.",
  },
  {
    q: "Qual a diferença entre psicanálise e outras terapias?",
    a: "A psicanálise não parte de um protocolo nem de um objetivo fixado de fora, como eliminar um sintoma. Trabalha com a fala livre e com a singularidade de cada pessoa. Muitas vezes, aquilo que fazia sofrer se transforma como efeito do próprio trabalho.",
  },
  {
    q: "Você atende convênios? E os valores?",
    a: "O atendimento é particular, sem convênios. Os valores e as condições são combinados diretamente na primeira conversa.",
  },
  {
    q: "O atendimento é presencial ou online? Atende crianças?",
    a: "No consultório, atendo adultos, de forma presencial, no Icaraí. Em situações específicas, é possível combinar sessões online: basta conversarmos.",
  },
  {
    q: "E se eu estiver em crise?",
    a: "O consultório não é um serviço de urgência. Em situação de risco, procure o pronto-atendimento mais próximo ou ligue para o SAMU (192). O CVV (188) atende 24 horas, de graça.",
  },
];
