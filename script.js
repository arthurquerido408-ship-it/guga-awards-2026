// ---------- utilidades ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const pad = n => String(n).padStart(2, "0");
const shuffle = arr => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const membro = Object.fromEntries(MEMBROS.map(m => [m.id, m]));
const apelido = id => (membro[id] ? membro[id].curto : id);
const fotoPrincipal = m => `assets/membros/${m.id}.jpg`;
const fotosDe = m => [fotoPrincipal(m), ...(m.fotos || [])];
const anos = Object.keys(ARQUIVO).sort((a, b) => b - a);
const pagina = document.body.dataset.page;

// ---------- barra superior e rodapé ----------
const LINKS = [
  ["index.html", "Home", "home"],
  ["participantes.html", "Participantes", "participantes"],
  ["quiz.html", "Quiz", "quiz"],
  ["historico.html", "Histórico", "historico"],
  ["retrospectiva.html", "Retrospectiva", "retrospectiva"],
];
document.body.insertAdjacentHTML("afterbegin", `
  <header class="navbar"><div class="container">
    <a class="logo" href="index.html">Guga Awards <span>2026</span></a>
    <nav>${LINKS.map(([href, nome, id]) => `<a href="${href}"${id === pagina ? ' class="active"' : ""}>${nome}</a>`).join("")}</nav>
  </div></header>`);
document.body.insertAdjacentHTML("beforeend", `
  <footer>EaiGugas · Guga Awards 2026 · 4ª edição</footer>
  <div class="lightbox" id="lightbox">
    <img alt="">
    <button class="close" aria-label="Fechar">✕</button>
    <button class="prev" aria-label="Anterior">‹</button>
    <button class="next" aria-label="Próxima">›</button>
    <span class="counter"></span>
  </div>`);

// ---------- lightbox ----------
const lb = $("#lightbox");
let lbLista = [], lbPos = 0;
function abrirFoto(lista, i) { lbLista = lista; lbPos = i; mostrarFoto(); lb.classList.add("open"); }
function mostrarFoto() {
  $("img", lb).src = lbLista[lbPos];
  $(".counter", lb).textContent = lbLista.length > 1 ? `${lbPos + 1} / ${lbLista.length}` : "";
  $(".prev", lb).style.display = $(".next", lb).style.display = lbLista.length > 1 ? "" : "none";
}
function passar(d) { lbPos = (lbPos + d + lbLista.length) % lbLista.length; mostrarFoto(); }
$(".close", lb).onclick = () => lb.classList.remove("open");
$(".prev", lb).onclick = () => passar(-1);
$(".next", lb).onclick = () => passar(1);
lb.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("open"); });
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") lb.classList.remove("open");
  if (e.key === "ArrowLeft") passar(-1);
  if (e.key === "ArrowRight") passar(1);
});

// prêmios por pessoa
const premios = {};
for (const ano of anos) for (const g of ARQUIVO[ano]) for (const it of g.itens) for (const q of it.quem)
  (premios[q] ||= []).push({ ano, cat: it.cat });

// ---------- HOME ----------
if (pagina === "home") {
  // slides
  const slider = $("#slider");
  const slides = MIDIA.slides;
  slider.insertAdjacentHTML("afterbegin", slides.map((s, i) => `<img src="${s}" alt=""${i === 0 ? ' class="on"' : ""}>`).join(""));
  let atual = 0;
  const ir = d => { const imgs = $$("img", slider); imgs[atual].classList.remove("on"); atual = (atual + d + imgs.length) % imgs.length; imgs[atual].classList.add("on"); };
  $(".prev", slider).onclick = () => ir(-1);
  $(".next", slider).onclick = () => ir(1);
  setInterval(() => ir(1), 5000);

  // contagem
  const inicio = new Date("2026-12-13T16:00:00-03:00").getTime();
  const fim = new Date("2026-12-14T04:00:00-03:00").getTime();
  function contar() {
    const agora = Date.now();
    if (agora >= inicio) {
      $("#countdown").innerHTML = `<div><strong>${agora < fim ? "Hoje" : "Encerrado"}</strong><span>${agora < fim ? "evento em andamento" : "até 2027"}</span></div>`;
      return;
    }
    const s = Math.floor((inicio - agora) / 1000);
    $("#cd-d").textContent = pad(Math.floor(s / 86400));
    $("#cd-h").textContent = pad(Math.floor(s / 3600) % 24);
    $("#cd-m").textContent = pad(Math.floor(s / 60) % 60);
    $("#cd-s").textContent = pad(s % 60);
  }
  contar(); setInterval(contar, 1000);

  // categorias 2026
  $("#categorias").innerHTML = CATEGORIAS_2026.map(g => `
    <div class="box">
      <h3>${g.grupo}</h3>
      <ul>${g.itens.map(c => `<li>${c.cat}${g.grupo === "Novas de 2026" ? '<span class="tag-new">nova</span>' : ""}</li>`).join("")}</ul>
    </div>`).join("");
}

// ---------- PARTICIPANTES ----------
if (pagina === "participantes") {
  $("#people").innerHTML = MEMBROS.map(m => {
    const fotos = fotosDe(m);
    const p = premios[m.id] || [];
    return `<article class="person">
      <img class="main" src="${fotos[0]}" alt="${m.curto}" loading="lazy"${m.pos ? ` style="object-position:${m.pos}"` : ""}>
      ${fotos.length > 1 ? `<div class="thumbs">${fotos.slice(1, 4).map((f, i) => `<img src="${f}" alt="" loading="lazy">`).join("")}</div>` : ""}
      <div class="body">
        <h3>${m.curto}</h3>
        <p class="real">${m.nome}</p>
        ${p.length ? `<ul>${p.map(x => `<li><span>${x.ano}</span>${x.cat}</li>`).join("")}</ul>` : ""}
      </div>
    </article>`;
  }).join("");
}

// ---------- HISTÓRICO ----------
if (pagina === "historico") {
  $("#year-nav").innerHTML = anos.map(a => `<a href="#ed-${a}">${a}</a>`).join("");
  $("#edicoes").innerHTML = anos.map(ano => {
    const atas = (window.ATAS || {})[ano] || [];
    return `<section class="section" id="ed-${ano}">
      <h2>Guga Awards ${ano}</h2>
      <div class="edition-grid">
        <div>
          <table class="results">
            <thead><tr><th>Categoria</th><th>Vencedor</th></tr></thead>
            <tbody>${ARQUIVO[ano].map(g => `
              <tr class="group"><td colspan="2">${g.grupo}</td></tr>
              ${g.itens.map(it => `<tr><td>${it.cat}</td><td><div class="winner">
                ${it.quem.map(q => membro[q] ? `<img src="${fotoPrincipal(membro[q])}" alt=""${membro[q].pos ? ` style="object-position:${membro[q].pos}"` : ""}>` : "").join("")}
                <span>${it.quem.map(apelido).join(" e ")}${it.obs ? ` <small>(${it.obs})</small>` : ""}</span></div></td></tr>`).join("")}`).join("")}
            </tbody>
          </table>
          ${ano === "2024" ? `<p class="note">De 2024 só ficaram registradas as categorias principais.</p>` : ""}
        </div>
        <div class="scans">${atas.length
          ? atas.map((src, i) => `<img src="${src}" alt="Ficha de votação ${ano}, página ${i + 1}" data-ano="${ano}" data-i="${i}">`).join("") + `<p>Ficha de votação original de ${ano}.</p>`
          : `<p>Sem foto da ficha de votação de ${ano}.</p>`}</div>
      </div>
    </section>`;
  }).join("");
  $("#edicoes").addEventListener("click", e => {
    const img = e.target.closest(".scans img");
    if (img) abrirFoto(ATAS[img.dataset.ano], +img.dataset.i);
  });
}

// ---------- QUIZ ----------
if (pagina === "quiz") {
  const geradas = [];
  for (const ano of anos) for (const g of ARQUIVO[ano]) for (const it of g.itens) {
    if (it.quem.length !== 1 || !membro[it.quem[0]]) continue;
    geradas.push({ q: `Quem ganhou ${it.cat} em ${ano}?`, ok: it.quem[0], c: `${apelido(it.quem[0])}, em ${ano}.` });
  }
  const ids = MEMBROS.map(m => m.id);
  let perguntas, i, acertos;

  function comecar() {
    perguntas = shuffle([...QUIZ_EXTRA, ...shuffle(geradas).slice(0, 10 - QUIZ_EXTRA.length)]).map(p => ({
      ...p, opcoes: p.opts ? shuffle(p.opts) : shuffle([p.ok, ...shuffle(ids.filter(x => x !== p.ok)).slice(0, 3)]),
    }));
    i = 0; acertos = 0; mostrar();
  }
  function mostrar() {
    const p = perguntas[i];
    $("#quiz").innerHTML = `
      <p class="count">Pergunta ${i + 1} de ${perguntas.length}</p>
      <h2>${p.q}</h2>
      <div class="options">${p.opcoes.map(v => `<button class="option" data-v="${v}">
        ${membro[v] ? `<img src="${fotoPrincipal(membro[v])}" alt=""${membro[v].pos ? ` style="object-position:${membro[v].pos}"` : ""}>` : ""}${apelido(v)}</button>`).join("")}</div>
      <p class="feedback"></p>`;
    $$(".option").forEach(b => b.onclick = () => responder(b));
  }
  function responder(b) {
    const p = perguntas[i], certo = b.dataset.v === p.ok;
    if (certo) acertos++;
    $$(".option").forEach(x => { x.disabled = true; if (x.dataset.v === p.ok) x.classList.add("right"); });
    if (!certo) b.classList.add("wrong");
    $(".feedback").innerHTML = `${certo ? "Certo." : "Errado."} ${p.c}<br><br><button class="btn" id="proxima">${i + 1 < perguntas.length ? "Próxima" : "Ver resultado"}</button>`;
    $("#proxima").onclick = () => (++i < perguntas.length ? mostrar() : resultado());
  }
  function resultado() {
    $("#quiz").innerHTML = `
      <p class="count">Resultado</p>
      <p class="score">${acertos}/${perguntas.length}</p>
      <p class="feedback">acertos</p>
      <button class="btn" id="denovo">Jogar de novo</button>`;
    $("#denovo").onclick = comecar;
  }
  $("#comecar").onclick = comecar;
}

// ---------- RETROSPECTIVA ----------
if (pagina === "retrospectiva") {
  const travado = !!MIDIA.bloqueado;
  const cadeado = `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

  // pop-up de senha (nenhuma senha funciona antes do evento)
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal" id="senha" role="dialog" aria-modal="true" aria-labelledby="senha-titulo">
      <form class="modal-box">
        <button type="button" class="modal-x" aria-label="Fechar">✕</button>
        <div class="modal-icone">${cadeado}</div>
        <h3 id="senha-titulo">Retrospectiva 2026</h3>
        <p class="muted">Digite a senha para desbloquear.</p>
        <input type="password" placeholder="Senha" autocomplete="off" required>
        <button class="btn" type="submit">Desbloquear</button>
        <p class="modal-erro" aria-live="polite"></p>
      </form>
    </div>`);
  const modal = $("#senha"), form = $("form", modal), campo = $("input", modal), erro = $(".modal-erro", modal);
  const abrirSenha = () => { erro.innerHTML = ""; campo.value = ""; modal.classList.add("open"); setTimeout(() => campo.focus(), 50); };
  const fecharSenha = () => modal.classList.remove("open");
  $(".modal-x", modal).onclick = fecharSenha;
  modal.addEventListener("click", e => { if (e.target === modal) fecharSenha(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fecharSenha(); });
  form.onsubmit = e => {
    e.preventDefault();
    const box = $(".modal-box", modal);
    box.classList.remove("tremer"); void box.offsetWidth; box.classList.add("tremer");
    erro.innerHTML = "<b>Senha incorreta.</b><br>A retrospectiva só passa ao vivo, no dia 13/12, para quem estiver no evento.";
    campo.value = ""; campo.focus();
  };

  // vídeo
  if (travado) {
    $("#video").classList.add("travado");
    $("#video").innerHTML = `
      ${MIDIA.capaVideo ? `<img src="${MIDIA.capaVideo}" alt="">` : ""}
      <button class="trava" type="button">${cadeado}<strong>Bloqueado até o evento</strong><span>Clique para desbloquear</span></button>`;
    $("#video .trava").onclick = abrirSenha;
  } else if (MIDIA.youtube) {
    $("#video").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${MIDIA.youtube}" title="Retrospectiva 2026" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  } else if (MIDIA.video) {
    $("#video").innerHTML = `<video src="${MIDIA.video}"${MIDIA.capaVideo ? ` poster="${MIDIA.capaVideo}"` : ""} controls playsinline preload="metadata"></video>`;
  } else {
    $("#video").innerHTML = `<p>O vídeo da retrospectiva 2026 será publicado aqui depois do evento.</p>`;
  }

  // fotos: 2026 também fica bloqueada até o evento
  const conjuntos = { "2026": MIDIA.fotos, anteriores: MIDIA.antigas };
  function galeria(k) {
    if (k === "2026" && travado) return abrirSenha();
    const lista = conjuntos[k];
    $("#gallery").innerHTML = lista.length
      ? lista.map((src, i) => `<img src="${src}" alt="" loading="lazy" data-i="${i}">`).join("")
      : `<p class="empty">As fotos de 2026 serão adicionadas em breve.</p>`;
    $$("#gallery img").forEach(img => img.onclick = () => abrirFoto(lista, +img.dataset.i));
    $$(".tabs button").forEach(b => b.classList.toggle("active", b.dataset.k === k));
  }
  $(".tabs").innerHTML = `<button data-k="2026"${travado ? ' class="locked"' : ""}>2026 ${travado ? "· bloqueado" : `(${MIDIA.fotos.length})`}</button><button data-k="anteriores">Anteriores (${MIDIA.antigas.length})</button>`;
  $(".tabs").onclick = e => { const b = e.target.closest("button"); if (b) galeria(b.dataset.k); };
  galeria(travado || !MIDIA.fotos.length ? "anteriores" : "2026");
}
