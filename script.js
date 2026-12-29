const SERVICES = [
  {
    cat: "social",
    tag: "Redes Sociais",
    title: "Gestão de Redes & Calendário",
    desc: "Planejamento editorial, pautas, copies e publicação multicanal.",
  },
  {
    cat: "social",
    tag: "Redes Sociais",
    title: "UGC & Creator Marketing",
    desc: "Briefing, curadoria, contratos e direitos de uso para whitelisting.",
  },
  {
    cat: "social",
    tag: "Redes Sociais",
    title: "Social Listening & Community",
    desc: "Moderação, SAC social, gestão de crises e construção de comunidade.",
  },
  {
    cat: "ads",
    tag: "Anúncios (Ads)",
    title: "Meta & TikTok Ads",
    desc: "Estrutura de campanhas, testes de criativos, CBO/ABO e escala.",
  },
  {
    cat: "ads",
    tag: "Anúncios (Ads)",
    title: "Google, YouTube & Performance Max",
    desc: "Busca de alta intenção, Shopping, Demand Gen e remarketing.",
  },
  {
    cat: "ads",
    tag: "Anúncios (Ads)",
    title: "LinkedIn Ads & Programática",
    desc: "Demanda B2B por cargo/conta (ABM), mídia display e DOOH.",
  },
  {
    cat: "edicao",
    tag: "Edição & Studio",
    title: "Edição de Vídeo & Short-Form",
    desc: "Reels, TikToks e Shorts com ritmo de retenção, legendas e sound design.",
  },
  {
    cat: "edicao",
    tag: "Edição & Studio",
    title: "Motion Graphics, VSLs & 3D",
    desc: "Animações explicativas, vinhetas, packshots 3D e criativos de resposta direta.",
  },
  {
    cat: "edicao",
    tag: "Edição & Studio",
    title: "Tratamento Fotográfico & Key Visual",
    desc: "Color grading, manipulação, peças de campanha e kits de lançamento.",
  },
  {
    cat: "growth",
    tag: "Web, SEO & Dados",
    title: "Landing Pages & CRO",
    desc: "Arquitetura de conversão, mapas de calor, testes A/B e velocidade.",
  },
  {
    cat: "growth",
    tag: "Web, SEO & Dados",
    title: "SEO Técnico, Conteúdo & GEO",
    desc: "Indexação, clusters semânticos, autoridade e otimização para respostas em IA.",
  },
  {
    cat: "growth",
    tag: "Web, SEO & Dados",
    title: "Tracking, CRM & Automação",
    desc: "GTM, Conversions API, atribuição, fluxos de e-mail/WhatsApp e dashboards.",
  },
];

const grid = document.getElementById("services-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderServices(filter = "all") {
  const items =
    filter === "all" ? SERVICES : SERVICES.filter((s) => s.cat === filter);
  grid.innerHTML = items
    .map(
      (s) => `
      <article class="service-card">
        <span class="service-card__tag">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderServices(btn.dataset.filter);
  });
});

document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.getElementById("plano-select");
    if (select) select.value = link.dataset.plan;
  });
});

const form = document.getElementById("briefing-form");
const output = document.getElementById("briefing-output");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  output.hidden = false;
  output.textContent = [
    "RESUMO DO BRIEFING",
    `Nome: ${data.get("nome")}`,
    `Contato: ${data.get("contato")}`,
    `Modelo: ${data.get("plano")}`,
    `Verba de mídia: ${data.get("verba")}`,
    `Objetivo: ${data.get("objetivo") || "Não informado"}`,
  ].join("\n");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderServices();
