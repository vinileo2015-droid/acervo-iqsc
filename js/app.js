(function () {
"use strict";
const A = window.ACERVO, $ = s => document.querySelector(s), main = $("#conteudo");
/* ordem de apresentação: por área, tópico e prova */
A.questoes.sort((a, b) => a.area - b.area || a.topico.localeCompare(b.topico) || a.prova.localeCompare(b.prova) || a.n - b.n);
const porId = Object.fromEntries(A.questoes.map(q => [q.id, q]));
const LETRAS = ["a", "b", "c", "d", "e"];

/* ---------- armazenamento (fica só neste navegador) ---------- */
const CHAVE = "acervo-iqsc-v1";
let semDisco = false;
function ler() {
  try { const d = JSON.parse(localStorage.getItem(CHAVE)); if (d && d.r) return d; } catch (e) { semDisco = true; }
  return { r: {}, m: {}, s: null };
}
let E = ler();
function gravar() { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) { semDisco = true; } }
/* E.r[id] = lista de tentativas {a: letra, ok: 0|1, t: data}; E.m[id] = marcada; E.s = sessão em andamento */
const hist = id => E.r[id] || [];
const ultima = id => hist(id).slice(-1)[0];
const estado = id => { const u = ultima(id); return !u ? "" : u.ok ? "ok" : "no"; };

/* ---------- mini-markdown + química ---------- */
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function linha(s) {
  const cofre = []; const guarda = h => "\u0001" + (cofre.push(h) - 1) + "\u0002";
  s = s.replace(/\$([^$]+)\$/g, (_, m) => {
    try { const k = katex.renderToString(m, { throwOnError: false, strict: false }); return guarda(m.length > 42 ? `<span class="longa">${k}</span>` : k); } catch (e) { return guarda(esc(m)); }
  });
  s = esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, src, leg) => guarda(`<span class="fig"><img data-src="${src}" src="${(window.IMAGENS || {})[src] || src}" alt="${alt.replace(/"/g, "&quot;")}">${leg ? `<span class="leg">${linha(leg)}</span>` : ""}</span>`))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(?!\s)([^*]+?)\*/g, "<i>$1</i>")
    .replace(/~([^~\s]+)~/g, "<sub>$1</sub>").replace(/\^([^\^\s]+)\^/g, "<sup>$1</sup>");
  return s.replace(/\u0001(\d+)\u0002/g, (_, i) => cofre[i]);
}
const leituras = k => { const l = (A.leituras || {})[k]; return !l ? "" : `<h2 id="ler-de-graca">Ler de graça</h2><p>Livros completos, abertos e legais, em inglês. Os links abrem direto na seção deste tópico.</p>${l.map(([n, s]) => `<details class="livro"><summary>${esc(n)} <span>${s.length === 1 ? "1 parte" : s.length + " partes"}</span></summary><ul>${s.map(([x, t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${/^\d+$/.test(x) ? "Capítulo " + x : x}</a> ${esc(t)}</li>`).join("")}</ul></details>`).join("")}`; };
const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function md(t) {
  const L = (t || "").replace(/^\n+|\s+$/g, "").split("\n"); let h = "", i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^\[\[interativo:(\w+)\]\]$/))) { h += `<section class="inter" data-i="${m[1]}" aria-label="Parte interativa"></section>`; i++; continue; }
    if ((m = l.match(/^:::(\w+)\s*(.*)$/))) {
      const b = []; i++; while (i < L.length && L[i].trim() !== ":::") b.push(L[i++]); i++;
      h += `<div class="nota ${m[1]}">${m[2] ? `<b>${linha(m[2])}</b>` : ""}${md(b.join("\n"))}</div>`; continue;
    }
    if ((m = l.match(/^(#{2,4})\s+(.*)$/))) { h += `<h${m[1].length} id="${slug(m[2])}">${linha(m[2])}</h${m[1].length}>`; i++; continue; }
    if (/^\$\$/.test(l)) { h += katex.renderToString(l.replace(/^\$\$|\$\$$/g, ""), { displayMode: true, throwOnError: false, strict: false }); i++; continue; }
    if (/^\|/.test(l)) {
      const R = []; while (i < L.length && /^\|/.test(L[i])) R.push(L[i++]);
      const cel = r => r.replace(/^\||\|\s*$/g, "").replace(/(\s)\|(?=\s)/g, "$1\u0001").split("\u0001").map(c => linha(c.trim()));
      const corpo = R.filter(r => !/^\|[\s:|-]+$/.test(r));
      h += `<div class="tab"><table><thead><tr>${cel(corpo[0]).map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${corpo.slice(1).map(r => `<tr>${cel(r).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; continue;
    }
    if (/^(-|\d+\.)\s/.test(l)) {
      const ord = /^\d/.test(l), ini = ord ? parseInt(l) : 1, it = [];
      while (i < L.length && /^(-|\d+\.)\s/.test(L[i])) it.push(L[i++].replace(/^(-|\d+\.)\s+/, ""));
      h += `<${ord ? `ol start="${ini}"` : "ul"}>${it.map(x => `<li>${linha(x)}</li>`).join("")}</${ord ? "ol" : "ul"}>`; continue;
    }
    const p = []; while (i < L.length && L[i].trim() && !/^(#{2,4}\s|:::|\||-\s|\d+\.\s|\$\$)/.test(L[i])) p.push(L[i++]);
    if (!p.length) { p.push(L[i++]); }
    const c = linha(p.join(" ")); h += /^<span class="fig">.*<\/span>$/.test(c) && !/<\/span>\s*[^<\s]/.test(c) ? c.replace(/^<span class="fig">/, '<span class="fig">') : `<p>${c}</p>`;
  }
  return h;
}
function ajustaFiguras(raiz) {
  raiz.querySelectorAll(".fig img").forEach(im => {
    const f = () => { const k = /\.png$|^data:image\/png/.test(im.getAttribute("src")) ? .62 : /\.webp$|^data:image\/webp/.test(im.getAttribute("src")) ? .5 : 0; if (k) im.style.width = Math.round(im.naturalWidth * k) + "px"; if (/\/[mrx]-[^/]+$/.test(im.dataset.src || "")) im.style.minWidth = Math.min(im.naturalWidth * (k || 1), 560) + "px"; };
    im.complete && im.naturalWidth ? f() : im.addEventListener("load", f);
  });
}

/* ---------- utilidades ---------- */
const area = id => A.areas.find(a => a.id === +id);
const qs = f => A.questoes.filter(f);
const fonte = q => `Prova ${q.prova}, questão ${q.n}`;
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
const texto = s => s.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\$\\ce\{([^}]*)\}\$/g, "$1").replace(/[*~^$]/g, "").replace(/\s+/g, " ").trim();
const corta = (s, n) => s.length > n ? s.slice(0, n).replace(/\s\S*$/, "") + "…" : s;
function placar(l) { const r = l.filter(q => estado(q.id)).length, c = l.filter(q => estado(q.id) === "ok").length; return r ? `${r} de ${l.length} respondidas, ${plural(c, "certa", "certas")}` : plural(l.length, "questão", "questões"); }
const tira = l => `<div class="tira">${l.map(q => `<button class="pt ${estado(q.id)}" data-abrir="${q.id}" title="${fonte(q)}" aria-label="${fonte(q)}: ${estado(q.id) === "ok" ? "acertou" : estado(q.id) === "no" ? "errou" : "não respondida"}"></button>`).join("")}</div>`;
function toast(t) { document.querySelectorAll(".toast").forEach(x => x.remove()); const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); }
function pagina(html, areaId) {
  main.innerHTML = html; areaId ? main.dataset.area = areaId : delete main.dataset.area;
  ajustaFiguras(main);
}

/* ---------- sessões de estudo ---------- */
function iniciar(lista, titulo, volta, i) {
  if (!lista.length) { toast("Nenhuma questão com esse filtro."); return; }
  E.s = { ids: lista.map(q => q.id), i: i || 0, titulo, volta: volta || "#/", feitas: {} }; gravar();
  location.hash === "#/estudar" ? rota() : location.hash = "#/estudar";
}

/* ---------- telas ---------- */
function inicio() {
  const t = A.questoes.length, resp = qs(q => estado(q.id)).length, err = qs(q => estado(q.id) === "no").length;
  const dias = Math.round((new Date(A.prova.data).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
  const s = E.s && E.s.ids.every(x => porId[x]) && Object.keys(E.s.feitas).length < E.s.ids.length ? E.s : null;
  pagina(`<h1>Questões da pós em Química do IQSC, por área</h1>
  <p class="lide">${dias > 0 ? `Faltam ${plural(dias, "dia", "dias")} para a prova de 2 de fevereiro de 2027. ` : ""}${resp ? `Você já respondeu ${resp} das ${t} questões do acervo.` : `Leia o resumo da área, responda uma questão por vez e confira a resolução. Suas respostas ficam salvas neste navegador.`}</p>
  <div class="acoes">${s ? `<a class="bt cheio" href="#/estudar">Continuar: ${esc(s.titulo)} (${s.i + 1} de ${s.ids.length})</a>` : ""}${err ? `<a class="bt" href="#/revisao">Rever ${plural(err, "erro", "erros")}</a>` : ""}</div>
  <ol class="cartao">${A.areas.map(a => {
    const l = qs(q => q.area === a.id);
    return `<li data-area="${a.id}"><span class="num">${a.id}</span><div><h2><a href="#/area/${a.id}">${a.nome}</a></h2><p>${l.length ? placar(l) : "Em preparação. Veja os tópicos que vão entrar."}</p></div>
    <div class="acoes"><a class="bt mini" href="#/area/${a.id}">${l.length ? "Abrir área" : "Ver tópicos"}</a></div>${l.length ? tira(l) : ""}</li>`;
  }).join("")}</ol>
  <p class="placar">Cada bolinha é uma questão: verde você acertou, vermelha com traço você errou, vazia falta responder.</p>`);
}

function telaArea(id) {
  const a = area(id); if (!a) return inicio();
  const l = qs(q => q.area === a.id), provas = [...new Set(l.map(q => q.prova))];
  pagina(`<a class="volta" href="#/">Todas as áreas</a><h1>${a.nome}</h1>
  <p class="lide">${l.length ? placar(l) + "." : "As questões e o resumo desta área ainda não entraram no acervo. Estes são os tópicos do programa."}</p>
  ${l.length ? `<form class="filtros" id="filtro"><label>Tópico<select name="t"><option value="">Todos</option>${Object.entries(a.topicos).map(([k, v]) => `<option value="${k}">${k} ${corta(v, 48)}</option>`).join("")}</select></label>
  <label>Prova<select name="p"><option value="">Todas</option>${provas.map(p => `<option>${p}</option>`).join("")}</select></label>
  <label>Situação<select name="e"><option value="">Todas</option><option value="novas">Não respondidas</option><option value="no">Errei na última vez</option><option value="ok">Acertei</option><option value="m">Marcadas</option></select></label>
  <label>Ordem<select name="o"><option value="">Por tópico</option><option value="x">Embaralhada</option></select></label>
  <button class="bt cheio" id="ir">Responder</button></form>` : ""}
  <ol class="cartao">${Object.entries(a.topicos).map(([k, v]) => {
    const tl = l.filter(q => q.topico === k);
    return `<li><span class="num">${k}</span><div><h3>${v}</h3><p>${tl.length ? placar(tl) : ""}</p></div><div class="acoes">${A.resumos[k] ? `<a class="bt mini" href="#/resumo/${k}">Ler resumo</a>` : ""}${tl.length ? `<button class="bt mini cheio" data-topico="${k}">Responder</button>` : ""}</div>${tl.length ? tira(tl) : ""}</li>`;
  }).join("")}</ol>`, a.id);
  const f = $("#filtro"); if (!f) return;
  const filtra = () => {
    const d = new FormData(f);
    return l.filter(q => (!d.get("t") || q.topico === d.get("t")) && (!d.get("p") || q.prova === d.get("p")) &&
      (!d.get("e") || (d.get("e") === "novas" ? !estado(q.id) : d.get("e") === "m" ? E.m[q.id] : estado(q.id) === d.get("e"))));
  };
  const conta = () => { const n = filtra().length; $("#ir").textContent = n ? `Responder ${plural(n, "questão", "questões")}` : "Nenhuma questão"; $("#ir").disabled = !n; };
  f.onchange = conta; conta();
  f.onsubmit = e => { e.preventDefault(); let x = filtra(); if (new FormData(f).get("o")) x = x.map(q => [Math.random(), q]).sort((m, n) => m[0] - n[0]).map(y => y[1]); iniciar(x, a.nome, "#/area/" + a.id); };
}

function resumo(k, ancora) {
  const t = A.resumos[k], a = area(k[0]); if (!t) return inicio();
  const ks = Object.keys(a.topicos).filter(x => A.resumos[x]), l = qs(q => q.topico === k);
  const c = (A.capas || {})[k];
  pagina(`<header class="capa"><div><a class="volta" href="#/area/${a.id}">${a.nome}</a><h1><span class="num">${k}</span> ${a.topicos[k]}</h1>${c ? `<p>${c.frase}</p>` : ""}
  <nav class="abas" aria-label="Tópicos da área">${ks.map(x => x === k ? `<span class="bt mini cheio" aria-current="page">${x}</span>` : `<a class="bt mini" href="#/resumo/${x}" title="${a.topicos[x]}">${x}</a>`).join("")}</nav></div>
  ${c ? `<figure><img src="${(window.IMAGENS || {})[c.img] || c.img}" alt="${c.alt}"><figcaption>${c.leg}</figcaption></figure>` : ""}</header>
  <div class="leitura"><aside class="indice"><span class="t">Neste resumo</span><ul id="ind"></ul></aside>
  <article class="rico">${md(t)}${leituras(k)}<div class="fim"><h3 style="margin-top:0">Pronto para testar?</h3><p>${plural(l.length, "questão", "questões")} de provas anteriores neste tópico.</p><button class="bt cheio" data-topico="${k}">Responder ${plural(l.length, "questão", "questões")}</button></div></article></div>`, a.id);
  $("#ind").innerHTML = [...main.querySelectorAll(".rico h2")].map(h => `<li><a href="#/resumo/${k}/${h.id}">${h.textContent}</a></li>`).join("");
  main.querySelectorAll("[data-i]").forEach(x => { const f = (window.INTERATIVOS || {})[x.dataset.i]; f ? f(x) : x.remove(); });
  if (ancora) { const el = document.getElementById(ancora); if (el) { const vai = () => el.scrollIntoView(); vai(); setTimeout(vai, 350); return true; } }
}

let escolha = null;
function estudar() {
  const s = E.s; if (!s || !s.ids.every(x => porId[x])) { location.hash = "#/"; return; }
  s.i = Math.max(0, Math.min(s.i, s.ids.length - 1));
  const q = porId[s.ids[s.i]], feita = s.feitas[q.id]; escolha = null;
  const ant = ultima(q.id);
  const resp = feita && ant ? ant : null;
  pagina(`<div class="questao"><section aria-label="Questão">
  <a class="volta" href="${s.volta}">Sair de ${esc(s.titulo)}</a>
  <div class="q-topo"><div class="q-fonte">${fonte(q)}${q.anulada ? ' <em class="anulada">anulada pelo IQSC</em>' : ""}<span>${q.topico} ${q.assunto}</span></div>
  <button class="bt mini" id="marca" aria-pressed="${!!E.m[q.id]}">${E.m[q.id] ? "Marcada para rever" : "Marcar para rever"}</button></div>
  <div class="enunciado rico">${md(q.enunciado)}</div>
  <ul class="alts">${LETRAS.filter(x => q.alt[x] !== undefined).map(x => {
    const c = resp ? (x === q.correta ? "certa" : x === resp.a ? "errada" : "") : "";
    const rot = resp ? (x === q.correta ? (resp.ok ? "Sua resposta, correta" : "Resposta correta") : x === resp.a ? "Sua resposta" : "") : "";
    return `<li><button class="${c}" data-alt="${x}" ${resp ? "disabled" : ""} aria-label="Alternativa ${x.toUpperCase()}"><span class="bolha" aria-hidden="true">${x.toUpperCase()}</span><span class="rico">${rot ? `<span class="rot">${rot}</span>` : ""}${md(q.alt[x]) || "<p>Estrutura (" + x + ") da figura</p>"}</span></button></li>`;
  }).join("")}</ul>
  <div id="pos">${resp ? depois(q, resp) : `<button class="bt cheio" id="conf" disabled>Conferir resposta</button>${ant ? `<p class="placar">Na última vez você ${ant.ok ? "acertou" : "errou"} esta questão.</p>` : ""}`}</div>
  <div class="q-nav"><button class="bt" id="ant" ${s.i ? "" : "disabled"}>Anterior</button><button class="bt ${resp ? "cheio" : ""}" id="prox">${s.i < s.ids.length - 1 ? "Próxima" : "Concluir"}</button></div></section>
  <aside class="painel"><details ${innerWidth > 960 ? "open" : ""}><summary>Questão ${s.i + 1} de ${s.ids.length}</summary><ol>${s.ids.map((id, i) => `<li><button class="${s.feitas[id] ? estado(id) : ""}" data-ir="${i}" ${i === s.i ? 'aria-current="true"' : ""} aria-label="Ir para a questão ${i + 1}">${i + 1}</button></li>`).join("")}</ol></details></aside></div>`, q.area);
}
function depois(q, r) {
  return `<div class="veredito ${r.ok ? "ok" : "no"}" role="status">${r.ok ? "Você acertou." : `Você marcou ${r.a.toUpperCase()}. A resposta correta é ${q.correta.toUpperCase()}.`}<small>${linha(q.curta)}</small></div>${q.anulada || q.oficial ? `<div class="nota aviso oficial">${q.anulada ? `<b>Questão anulada no gabarito oficial</b><p>O IQSC não publicou resposta. Aqui vale a alternativa ${q.correta.toUpperCase()}, pelo motivo explicado na resolução.</p>` : `<b>O gabarito oficial traz a letra ${q.oficial.toUpperCase()}</b><p>Aqui vale a alternativa ${q.correta.toUpperCase()}, que é a resposta correta pela química. A resolução explica a diferença.</p>`}</div>` : ""}
  <div class="acoes"><button class="bt cheio" id="verres" aria-expanded="false">Ver resolução detalhada</button><button class="bt" id="denovo">Responder de novo</button><a class="bt" href="#/resumo/${q.topico}${q.ancora ? "/" + q.ancora : ""}">Ler o resumo</a></div><div id="res" hidden></div>`;
}
function resolucao(q) {
  return `<div class="resol rico"><h3>O que a questão pede</h3>${md(q.pede)}<h3>Passo a passo</h3>${md(q.passos)}
  <h3>Alternativa por alternativa</h3><ul class="porque">${LETRAS.filter(x => q.porque[x]).map(x => `<li class="${x === q.correta ? "certa" : ""}"><span class="bolha">${x.toUpperCase()}</span><div>${md(q.porque[x])}</div></li>`).join("")}</ul>
  ${q.ressalva ? `<div class="nota aviso"><b>Ressalva sobre esta questão</b>${md(q.ressalva)}</div>` : ""}
  <div class="nota"><b>Para levar para a prova</b>${md(q.guarde)}</div></div>`;
}
function responder(x) {
  const s = E.s, q = porId[s.ids[s.i]];
  (E.r[q.id] = hist(q.id)).push({ a: x, ok: x === q.correta ? 1 : 0, t: Date.now() });
  s.feitas[q.id] = 1; gravar(); const y = scrollY; estudar(); scrollTo(0, y);
}
function passo(d) {
  const s = E.s;
  if (d > 0 && s.i === s.ids.length - 1) { location.hash = "#/fim"; return; }
  s.i += d; gravar(); estudar(); scrollTo(0, 0); main.focus({ preventScroll: true });
}
function fim() {
  const s = E.s; if (!s) return inicio();
  const f = s.ids.filter(i => s.feitas[i]), c = f.filter(i => estado(i) === "ok"), e = f.filter(i => estado(i) === "no").map(i => porId[i]);
  pagina(`<h1>${f.length ? `${c.length} de ${f.length} certas` : "Você não respondeu nenhuma questão"}</h1><p class="lide">${esc(s.titulo)}. ${s.ids.length > f.length ? `${plural(s.ids.length - f.length, "questão ficou", "questões ficaram")} sem resposta.` : "Você respondeu todas as questões desta lista."}</p>
  <div class="acoes">${e.length ? `<button class="bt cheio" id="refazer">Refazer ${plural(e.length, "erro", "erros")}</button>` : ""}<a class="bt" href="#/estudar">Voltar às questões</a><a class="bt" href="${s.volta}">Escolher outra lista</a></div>${e.length ? listaErros(e) : ""}`, porId[s.ids[0]].area);
  if (e.length) $("#refazer").onclick = () => iniciar(e, "Refazer erros", s.volta);
}
const listaErros = l => `<ul class="erros">${l.map(q => { const u = ultima(q.id); return `<li><div>${esc(corta(texto(q.enunciado), 110))}<small>${fonte(q)}. ${q.topico} ${q.assunto}.${u ? ` Você marcou ${u.a.toUpperCase()}${u.ok ? ", correta" : "; a correta é " + q.correta.toUpperCase()}.` : ""}</small></div><button class="bt mini" data-abrir="${q.id}">Abrir</button></li>`; }).join("")}</ul>`;

function revisao() {
  const err = qs(q => estado(q.id) === "no"), mar = qs(q => E.m[q.id]), cor = qs(q => estado(q.id) === "ok" && hist(q.id).some(t => !t.ok));
  const grupos = l => A.areas.map(a => { const x = l.filter(q => q.area === a.id); return x.length ? `<div data-area="${a.id}"><h3 style="color:var(--area);margin-top:1rem">${a.nome}</h3>${listaErros(x)}</div>` : ""; }).join("");
  pagina(`<h1>Revisão</h1><p class="lide">Uma questão sai da lista de erros quando você acerta ao refazê-la.</p>
  <h2>${err.length ? plural(err.length, "questão para corrigir", "questões para corrigir") : "Nenhum erro pendente"}</h2>
  ${err.length ? `<div class="acoes" style="margin-top:.75rem"><button class="bt cheio" id="rerr">Refazer ${err.length === 1 ? "a questão" : "as " + err.length + " questões"}</button></div>${grupos(err)}` : `<p class="vazio">As questões que você errar aparecem aqui, separadas por área. <a href="#/">Escolher uma área</a></p>`}
  ${mar.length ? `<h2 style="margin-top:2rem">Marcadas para rever</h2><div class="acoes" style="margin-top:.75rem"><button class="bt" id="rmar">Responder ${plural(mar.length, "marcada", "marcadas")}</button></div>${grupos(mar)}` : ""}
  ${cor.length ? `<h2 style="margin-top:2rem">Já corrigidas</h2><p class="placar">Você errou antes e acertou depois.</p>${grupos(cor)}` : ""}
  <h2 style="margin-top:2.5rem">Suas respostas salvas</h2><p class="lide">${semDisco ? "Este navegador não está deixando salvar. Saia do modo anônimo ou guarde uma cópia antes de fechar." : "Elas ficam só neste navegador. Para usar em outro aparelho, guarde uma cópia aqui e abra o arquivo lá."}</p>
  <div class="acoes"><button class="bt" id="exp">Guardar uma cópia</button><label class="bt">Abrir uma cópia<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="bt" id="zera">Apagar tudo</button></div>`);
  if (err.length) $("#rerr").onclick = () => iniciar(err, "Revisão dos erros", "#/revisao");
  if (mar.length) $("#rmar").onclick = () => iniciar(mar, "Questões marcadas", "#/revisao");
  $("#exp").onclick = () => { const u = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: "application/json" })), a = document.createElement("a"); a.href = u; a.download = "acervo-iqsc-respostas.json"; a.click(); URL.revokeObjectURL(u); };
  $("#imp").onchange = async e => {
    try { const d = JSON.parse(await e.target.files[0].text()); if (!d.r || typeof d.r !== "object") throw 0;
      for (const id in d.r) { if (!porId[id] || !Array.isArray(d.r[id])) continue; const v = new Map([...hist(id), ...d.r[id]].map(t => [t.t, t])); E.r[id] = [...v.values()].sort((a, b) => a.t - b.t); }
      for (const id in d.m || {}) if (porId[id] && d.m[id]) E.m[id] = 1;
      gravar(); revisao(); toast("Respostas da cópia adicionadas.");
    } catch (x) { toast("Esse arquivo não é uma cópia do acervo."); }
  };
  $("#zera").onclick = () => { if (confirm("Apagar todas as suas respostas e marcações deste navegador? Não dá para desfazer.")) { E = { r: {}, m: {}, s: null }; gravar(); revisao(); toast("Respostas apagadas."); } };
}

/* ---------- rotas e eventos ---------- */
function rota() {
  const p = location.hash.replace(/^#\/?/, "").split("/"); let fica = false;
  ({ area: () => telaArea(p[1]), resumo: () => { fica = resumo(p[1], p[2]); }, estudar, fim, revisao }[p[0]] || inicio)();
  const at = p[0] === "area" ? p[1] : p[0] === "resumo" ? p[1][0] : p[0] === "estudar" && E.s && porId[E.s.ids[E.s.i]] ? String(porId[E.s.ids[E.s.i]].area) : "";
  $("#nav").innerHTML = A.areas.map(a => `<a href="#/area/${a.id}" data-area="${a.id}" ${at === String(a.id) ? 'aria-current="page"' : ""}>${a.nome.replace("Química ", "")}</a>`).join("") + `<a href="#/revisao" ${p[0] === "revisao" ? 'aria-current="page"' : ""}>Revisão</a>`;
  if (!fica) scrollTo(0, 0);
}
addEventListener("hashchange", rota);
main.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.topico) { const a = area(d.topico[0]); iniciar(qs(q => q.topico === d.topico), `${d.topico} ${corta(a.topicos[d.topico], 40)}`, "#/area/" + a.id); }
  else if (d.abrir) { const q = porId[d.abrir], l = qs(x => x.topico === q.topico); iniciar(l, `${q.topico} ${corta(area(q.area).topicos[q.topico], 40)}`, location.hash === "#/estudar" || location.hash === "#/fim" ? "#/area/" + q.area : location.hash || "#/", l.indexOf(q)); }
  else if (d.alt && !b.disabled) { escolha = d.alt; main.querySelectorAll(".alts button").forEach(x => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); }); $("#conf").disabled = false; }
  else if (b.id === "conf") responder(escolha);
  else if (b.id === "verres") { const r = $("#res"), q = porId[E.s.ids[E.s.i]]; if (!r.innerHTML) { r.innerHTML = resolucao(q); ajustaFiguras(r); } r.hidden = !r.hidden; b.setAttribute("aria-expanded", !r.hidden); b.textContent = r.hidden ? "Ver resolução detalhada" : "Fechar resolução"; }
  else if (b.id === "denovo") { delete E.s.feitas[E.s.ids[E.s.i]]; gravar(); estudar(); }
  else if (b.id === "marca") { const id = E.s.ids[E.s.i]; E.m[id] ? delete E.m[id] : E.m[id] = 1; gravar(); b.setAttribute("aria-pressed", !!E.m[id]); b.textContent = E.m[id] ? "Marcada para rever" : "Marcar para rever"; }
  else if (b.id === "prox") passo(1); else if (b.id === "ant") passo(-1);
  else if (d.ir) { E.s.i = +d.ir; gravar(); estudar(); scrollTo(0, 0); }
});
addEventListener("keydown", e => {
  if (location.hash !== "#/estudar" || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (LETRAS.includes(k)) { const b = main.querySelector(`[data-alt="${k}"]:not(:disabled)`); if (b) { b.click(); b.focus(); } }
  else if (k === "arrowright") passo(1); else if (k === "arrowleft" && E.s.i) passo(-1);
});
rota();
})();
