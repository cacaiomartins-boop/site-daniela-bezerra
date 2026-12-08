// Todos os textos, links e dados do site ficam aqui.
// Para trocar telefone, endereço ou textos, edite só este arquivo.

export const clinic = {
  name: "Dra. Daniela Santos Bezerra",
  shortName: "Dra. Daniela Bezerra",
  role: "Psicanalista",
  // Número com DDI e DDD, só dígitos. Informado pelo Caio em 05/12/2026: +55 21 99946-5218.
  whatsapp: "5521999465218",
  whatsappMessage:
    "Olá, Dra. Daniela! Vim pelo seu site e gostaria de marcar uma primeira consulta.",
  crp: "CRP 05/74758", // fonte: página de docentes da Casa Plural. Confirmar com ela.
  instagramHandle: "@psicanalistadanielabezerra",
  instagram: "https://www.instagram.com/psicanalistadanielabezerra/",
  address: {
    street: "Rua Ator Paulo Gustavo, 383 — sala 801",
    district: "Icaraí",
    city: "Niterói",
    state: "RJ",
    cep: "24230-054",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Ator+Paulo+Gustavo+383+Icara%C3%AD+Niter%C3%B3i",
  curriculumUrl: "https://www.escavador.com/sobre/1662945/daniela-santos-bezerra",
  siteUrl: "https://www.psicanalistadanielabezerra.com.br",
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
    "Minha formação se fez também fora do consultório. Por mais de 22 anos trabalhei na saúde mental pública (SUS), em hospital geral, em internação psiquiátrica e em CAPS, escutando pessoas em sofrimento grave, em psicose e em uso de drogas. Essa experiência marca a minha clínica: uma escuta que não se assusta com o que é difícil de ouvir.",
    "Hoje divido o consultório, em Niterói e online, com a docência em cursos de pós-graduação e com a pesquisa e a escrita: sou autora de dois livros e de artigos sobre clínica psicanalítica, saúde mental e drogas.",
  ],
  facts: [
    { big: "2001", small: "início da formação psicanalítica no Laço Analítico" },
    { big: "+22", small: "anos na saúde mental pública (SUS)" },
    { big: "2", small: "livros publicados" },
    { big: "USP", small: "pós-doutorado, com estágio na Sorbonne Paris Nord" },
  ],
};

export const timeline = [
  {
    year: "1992 – 97",
    text: "Graduação em Psicologia na UNESP (1992 a 1996) e, em 1997, aprimoramento em Psicologia Hospitalar no Hospital das Clínicas da USP.",
  },
  {
    year: "2001",
    text: "Início da formação no Laço Analítico Escola de Psicanálise e dos atendimentos em consultório.",
  },
  {
    year: "2001 – 2023",
    text: "Saúde mental pública em Mato Grosso: hospital geral, CAPS e internação psiquiátrica; responsável pela política estadual sobre álcool e outras drogas.",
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
    text: "Pós-doutorado na USP, com estágio na Sorbonne Paris Nord. Passa a atender em Niterói.",
  },
];

export const teaching = [
  "Instituto ESPE (online): Toxicomanias em Freud",
  "Centro Mineiro de Humanidades (online): Saúde Mental, Álcool e Outras Drogas",
  "UNIC: Especialização em Psicanálise e Saúde Mental",
  "Universidade de Vassouras: Psicanálise, teoria e práxis",
];

export const supervision = {
  label: "Supervisão clínica",
  text: "Individual e coletiva. A coletiva é quinzenal, às quintas-feiras, das 19h às 20h (horário de Brasília).",
};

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
    year: "2025",
    title:
      "Sofrimento psíquico ou transtorno mental? Impasses clínico-políticos entre demanda e acolhimento",
    venue: "Analytica: Revista de Psicanálise (coautoria)",
    // sem link: o DOI (10.69751/arp.v14i28.5655) leva a um certificado inválido no site da revista (08/12/2026)
  },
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
    year: "2009",
    title: "A articulação moebiana entre a clínica e a política nos serviços de atenção psicossocial",
    venue: "Psicologia Hospitalar",
    url: "https://pepsic.bvsalud.org/scielo.php?script=sci_arttext&pid=S1677-74092009000200005",
  },
  {
    year: "2009",
    title:
      "A transferência como articuladora entre a clínica e a política nos serviços de atenção psicossocial",
    venue: "Revista Latinoamericana de Psicopatologia Fundamental (coautoria)",
  },
];

export const interview = {
  label: "Entrevista",
  title: "Mortes por sufocamento: uma realidade constante",
  meta: "Canal Inconsciente Coletivo, 2022",
  url: "https://youtu.be/EY7xdFWncaI",
};

export const steps = [
  {
    title: "A primeira consulta",
    text: "Você escreve pelo WhatsApp e marcamos a primeira consulta, presencial ou online.",
  },
  {
    title: "Entrevistas preliminares",
    text: "Nos primeiros encontros iremos delinear as principais questões que te fazem querer saber de que modo uma análise pode te ajudar. Você tem a palavra da maneira mais livre possível.",
  },
  {
    title: "O trabalho",
    text: "A análise visa uma construção de saber a partir de pontos importantes para cada sujeito, que, a cada sessão, poderá se surpreender com ideias e sentimentos inusitados, trazendo à tona conteúdos inconscientes. Se “o coração tem razões que a razão desconhece”, como disse o filósofo Pascal, empreenderemos juntos um saber sobre essas razões.",
  },
];

export const faq = [
  {
    q: "Como é a primeira consulta?",
    a: "Você conta o que o traz, no seu tempo, e eu escuto. Vemos juntos se faz sentido começar uma análise e como seria o trabalho. Esses primeiros encontros são as entrevistas preliminares.",
  },
  {
    q: "Quanto tempo dura uma análise e com que frequência são as sessões?",
    a: "Não há um prazo definido de antemão. Depende do que cada pessoa busca e do que vai se descobrindo pelo caminho: alguns trabalhos são mais breves, outros se estendem por anos. A frequência dos encontros é combinada caso a caso.",
  },
  {
    q: "Qual a diferença entre psicanálise e outras terapias?",
    a: "A psicanálise não parte de um protocolo nem de um objetivo fixado de fora, como eliminar um sintoma. Trabalha com a fala livre e com a singularidade, visando lidar com a causa ou com a estrutura das questões e não somente com sintomas previamente diagnosticados.",
  },
  {
    q: "Você atende convênios? E os valores?",
    a: "O atendimento é particular, sem convênios. Os valores são combinados diretamente comigo no primeiro encontro.",
  },
  {
    q: "O atendimento é presencial ou online?",
    a: "Atendo adultos presencialmente, no consultório em Icaraí, e também online, para pessoas de qualquer lugar.",
  },
  {
    q: "E se eu estiver em crise?",
    a: "O consultório não é um serviço de urgência, mas você ou alguém próximo pode tentar contato comigo: pensaremos juntos o melhor modo de acolher o que está acontecendo e poderei buscar a melhor condução desse momento difícil. Há uma rede de contatos em saúde mental que podemos acionar. Em risco imediato, procure o pronto-atendimento mais próximo ou ligue para o SAMU (192).",
  },
];
