// ===== Participantes =====
// curto = apelido. nome = nome real.
// fotos: lista de fotos extras da pessoa (assets/membros/<id>-2.jpg etc). A principal é assets/membros/<id>.jpg.
// pos: enquadramento da foto principal (x% y%).
window.MEMBROS = [
  { id: "boss",     curto: "Boss",       nome: "Arthur Querido",    fotos: [] },
  { id: "binha",    curto: "Binha",      nome: "Binha",             fotos: [], pos: "60% 75%" },
  { id: "caio",     curto: "Caião",      nome: "Caio Augusto",      fotos: [] },
  { id: "enrico",   curto: "Dacueba",    nome: "Enrico",            fotos: [] },
  { id: "fabricio", curto: "Xabu",       nome: "Fabricio",          fotos: [] },
  { id: "fojo",     curto: "Gabiru",     nome: "Gabriel Fojo",      fotos: [], pos: "45% 50%" },
  { id: "giba",     curto: "Giba",       nome: "Giba",              fotos: [] },
  { id: "kaue",     curto: "Kxgs",       nome: "Kauê Pacco",        fotos: [] },
  { id: "leopoldo", curto: "Lelo",       nome: "Leopoldo",          fotos: [] },
  { id: "palma",    curto: "Clemencio",  nome: "Lucas Palma",       fotos: [], pos: "50% 80%" },
  { id: "munir",    curto: "Abud Sadek", nome: "Munir Khali",       fotos: [] },
  { id: "matheus",  curto: "Mabe",       nome: "Matheus B",         fotos: [], pos: "50% 85%" },
  { id: "cherin",   curto: "Cherin",     nome: "Rafael Cherin",     fotos: [] },
  { id: "seculin",  curto: "Bolo",       nome: "Thiago Seculin",    fotos: [] },
  { id: "valverde", curto: "Val",        nome: "Vinicius Valverde", fotos: [] },
];

// ===== Arquivo =====
// quem: id do membro (ou texto livre). obs: observação.
window.ARQUIVO = {
  2025: [
    { grupo: "Principais", itens: [
      { cat: "Guga of the Year", quem: ["kaue", "giba"], obs: "empate" },
      { cat: "Flop of the Year", quem: ["leopoldo"] },
    ]},
    { grupo: "Clássicas", itens: [
      { cat: "Most Improved Player", quem: ["enrico"] },
      { cat: "Aliado do ano",        quem: ["giba"] },
      { cat: "Ghost do ano",         quem: ["cherin"] },
      { cat: "Crocodilo do ano",     quem: ["cherin"] },
      { cat: "Fruta do ano",         quem: ["caio"] },
      { cat: "Quentão do ano",       quem: ["valverde"] },
      { cat: "Gelado do ano",        quem: ["matheus"] },
    ]},
    { grupo: "Secundárias", itens: [
      { cat: "Ref do ano",           quem: ["boss"] },
      { cat: "Pesado do ano",        quem: ["binha"] },
      { cat: "Fiscal do ano",        quem: ["giba"] },
      { cat: "Inseguro do ano",      quem: ["cherin"] },
      { cat: "Mimado do ano",        quem: ["matheus"] },
      { cat: "Shmok do ano",         quem: ["binha"] },
      { cat: "Drugue do ano",        quem: ["seculin"] },
      { cat: "Braço curto do ano",   quem: ["binha"] },
    ]},
    { grupo: "Criadas na hora", itens: [
      { cat: "Reels do ano",         quem: ["binha"] },
      { cat: "Sexo do ano",          quem: ["kaue"] },
      { cat: "Prepotente do ano",    quem: ["cherin"] },
      { cat: "Voto burro da noite",  quem: ["kaue"], obs: "votou Binha pra Crocodilo" },
      { cat: "Foguete",              quem: ["ilegível"] },
    ]},
  ],
  // resgatado do site do Kauê (só as categorias principais sobreviveram)
  2024: [
    { grupo: "Principais", itens: [
      { cat: "Guga of the Year", quem: ["giba"] },
      { cat: "Flop of the Year", quem: ["enrico"] },
    ]},
    { grupo: "Clássicas", itens: [
      { cat: "Revelação do ano",  quem: ["fabricio"] },
      { cat: "Aliado do ano",     quem: ["giba"] },
      { cat: "Ghost do ano",      quem: ["munir"] },
      { cat: "Crocodilo do ano",  quem: ["cherin"] },
    ]},
  ],
};

// ===== Categorias 2026 — FECHADAS (votação da Comissão, 08.12) =====
// tipo "texto" = não é uma pessoa (fica fora do Bolão). desc = linha que aparece no site.
// saíram: Reels, Sexo, Crocodilo, Shmok, Fiscal, Mimado, Prepotente.
window.CATEGORIAS_2026 = [
  { grupo: "Principais", itens: [
    { cat: "Guga of the Year" },
    { cat: "Flop of the Year" },
  ]},
  { grupo: "Clássicas", itens: [
    { cat: "Most Improved Player" },
    { cat: "Aliado do ano" },
    { cat: "Ghost do ano" },
    { cat: "Fruta do ano" },
    { cat: "Quentão do ano" },
    { cat: "Gelado do ano" },
  ]},
  { grupo: "Secundárias", itens: [
    { cat: "Ref do ano" },
    { cat: "Pesado do ano" },
    { cat: "Inseguro do ano" },
    { cat: "Braço curto do ano" },
    { cat: "Drugue do ano" },
  ]},
  { grupo: "Novas de 2026", itens: [
    { cat: "Mala do ano" },
    { cat: "Fofo do ano" },
    { cat: "Maridão do ano" },
    { cat: "Amador do ano" },
    { cat: "Amor do ano" },
    { cat: "Ragebaiter do ano" },
  ]},
  { grupo: "Da noite", itens: [
    { cat: "Voto burro da noite" },
    { cat: "Charrada do ano", tipo: "texto" },
    { cat: "Palavra do ano", tipo: "texto" },
  ]},
];

// ===== Mídia =====
window.MIDIA = {
  // retrospectiva 2026: fica bloqueada até o evento (qualquer senha dá erro).
  // depois do evento: bloqueado: false e youtube: "<id do vídeo>" (ou video: "assets/video/....mp4")
  bloqueado: true,
  youtube: null,
  video: null,
  capaVideo: "assets/video/capa.jpg",
  fotos: [...Array(84)].map((_, i) => `assets/galeria/2026/foto-${String(i + 1).padStart(2, "0")}.jpg`),  // galeria 2026
  antigas: [...Array(50)].map((_, i) => `assets/galeria/antigas/foto-${String(i + 1).padStart(2, "0")}.jpg`),
  // carrossel da Home: 3 fotos do site do Kauê + fotos de 2026
  slides: [
    "assets/galeria/antigas/slide-1.jpg", "assets/galeria/2026/foto-80.jpg", "assets/galeria/2026/foto-16.jpg",
    "assets/galeria/antigas/slide-2.jpg", "assets/galeria/2026/foto-45.jpg", "assets/galeria/2026/foto-58.jpg",
    "assets/galeria/antigas/slide-3.jpg", "assets/galeria/2026/foto-61.jpg", "assets/galeria/2026/foto-25.jpg",
    "assets/galeria/2026/foto-21.jpg", "assets/galeria/2026/foto-05.jpg",
  ],
};

// ===== Fotos das atas de votação =====
window.ATAS = {
  2025: ["assets/ata-2025-1.jpg", "assets/ata-2025-2.jpg"],
};

// ===== Quiz: perguntas fixas (as outras são geradas do histórico) =====
window.QUIZ_EXTRA = [
  { q: "Quem costuma achar os bagui uma merda?", ok: "binha", c: "Ele mesmo, Binha é rei da negatividade." },
  { q: "De quem foi a frase \"eu me amo\"?", ok: "boss", c: "Na ocasião, Boss estava de trampo novo e afirmou se amar." },
  { q: "Qual foi a Palavra do ano em 2025?", ok: "Calhorda", opts: ["Calhorda", "Pilantra", "Safado", "Bandido"], c: "Calhorda." },
];
