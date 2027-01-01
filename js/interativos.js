/* Partes interativas dos resumos. No texto: uma linha [[interativo:nome]]. */
window.INTERATIVOS = (function () {
"use strict";
const NS = "http://www.w3.org/2000/svg";
const num = (x, c) => x.toFixed(c === undefined ? 1 : c).replace(".", ",");
const sub = s => s.replace(/~([^~]+)~/g, "<sub>$1</sub>").replace(/\^([^^]+)\^/g, "<sup>$1</sup>");
let n = 0;
function caixa(el, titulo, dica) {
  el.innerHTML = `<h4>${titulo}</h4><p class="dica">${dica}</p><div class="i-corpo"></div>`;
  return el.querySelector(".i-corpo");
}
const escolha = (nome, rot, ops, sel) => { const id = "i" + (++n); return `<label for="${id}">${rot}<select id="${id}" name="${nome}">${ops.map(([v, t]) => `<option value="${v}" ${v === sel ? "selected" : ""}>${t}</option>`).join("")}</select></label>`; };
const arco = (q, r, x, y) => [x + r * Math.sin(q), y - r * Math.cos(q)];
const T = (x, y, t, o) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${(o && o.a) || "middle"}" font-size="${(o && o.z) || 14}" font-weight="${(o && o.w) || 400}" fill="${(o && o.c) || "currentColor"}">${t}</text>`;
const HALO = `<text stroke="var(--papel)" stroke-width="4" paint-order="stroke" stroke-linejoin="round"`;
const SB = "₀₁₂₃₄₅₆₇₈₉", fs = s => s.replace(/~(\d+)~/g, (_, d) => [...d].map(k => SB[k]).join(""));

/* ---------- 3.1: moléculas em 3D ---------- */
function orbitais(el) {
  const c = caixa(el, "Gire a molécula", "Arraste a figura ou use o controle. Os lóbulos são os orbitais p que não entraram na hibridização.");
  const M = {
    metano: { at: [["C", 0, 0, 0], ["H", -.666, -.83, -.248], ["H", -.428, .934, -.372], ["H", .118, .06, 1.084], ["H", .975, -.164, -.464]], p: [], t: "Metano, sp³", d: "4 domínios. Ângulo H–C–H de 109,5°. Nenhum orbital p sobra: só ligações σ (4)." },
    eteno: { at: [["C", -.668, 0, 0], ["C", .668, 0, 0], ["H", -1.228, .93, 0], ["H", -1.228, -.93, 0], ["H", 1.228, -.93, 0], ["H", 1.228, .93, 0]], p: [[0, 0, 1]], t: "Eteno, sp²", d: "3 domínios. Ângulos perto de 120°, tudo no mesmo plano. Um orbital p em cada C forma a π. Total: 5 σ e 1 π." },
    etino: { at: [["C", -.6, 0, 0], ["C", .6, 0, 0], ["H", -1.666, 0, 0], ["H", 1.666, 0, 0]], p: [[0, 0, 1], [0, 1, 0]], t: "Etino, sp", d: "2 domínios. Molécula linear, 180°. Dois orbitais p em cada C formam duas π perpendiculares. Total: 3 σ e 2 π." }
  };
  c.innerHTML = `<div class="i-bts" role="group" aria-label="Molécula">${Object.entries(M).map(([k, m]) => `<button class="bt mini" data-m="${k}">${m.t}</button>`).join("")}</div>
  <div class="i-duas"><canvas width="720" height="520" role="img" aria-label="Modelo tridimensional da molécula escolhida"></canvas><div><p class="i-res" aria-live="polite"></p><label>Girar<input type="range" min="-180" max="180" value="-32" name="g"></label><label class="i-check"><input type="checkbox" name="p" checked> Mostrar orbitais p</label></div></div>`;
  const cv = c.querySelector("canvas"), x = cv.getContext("2d"), g = c.querySelector("[name=g]"), pp = c.querySelector("[name=p]");
  let k = "eteno", inc = .42;
  const COR = { C: ["#8a93a8", "#2f384c"], H: ["#ffffff", "#aab3c6"] }, RA = { C: 40, H: 27 };
  function desenha() {
    const m = M[k], a = g.value * Math.PI / 180, e = 165, W = cv.width / 2, H = cv.height / 2, ca = Math.cos(a), sa = Math.sin(a), ci = Math.cos(inc), si = Math.sin(inc);
    const pr = v => { const X = v[0] * ca - v[1] * sa, Y = v[0] * sa + v[1] * ca, Z = v[2]; return [X, Z * ci + Y * si, -Y * ci + Z * si]; }; // x tela, y tela (cima), profundidade
    const P = m.at.map(t => pr(t.slice(1))), I = [];
    m.at.forEach((t, i) => I.push({ z: P[i][2], f() { const s = 1 + P[i][2] * .06, r = RA[t[0]] * s, X = W + P[i][0] * e, Y = H - P[i][1] * e, G = x.createRadialGradient(X - r * .35, Y - r * .4, r * .1, X, Y, r); G.addColorStop(0, COR[t[0]][0]); G.addColorStop(1, COR[t[0]][1]); x.fillStyle = G; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); } }));
    const liga = (i, j) => I.push({ z: (P[i][2] + P[j][2]) / 2 - .05, f() { x.strokeStyle = "#8d97ad"; x.lineWidth = 17; x.lineCap = "round"; x.beginPath(); x.moveTo(W + P[i][0] * e, H - P[i][1] * e); x.lineTo(W + P[j][0] * e, H - P[j][1] * e); x.stroke(); } });
    for (let i = 0; i < m.at.length; i++) for (let j = 0; j < i; j++) { const d = Math.hypot(...[1, 2, 3].map(q => m.at[i][q] - m.at[j][q])); if (d < 1.45) liga(i, j); }
    if (pp.checked) m.p.forEach(ei => m.at.forEach(t => { if (t[0] !== "C") return; [1, -1].forEach(s => {
      const o = t.slice(1).map((v, q) => v + ei[q] * s * .62), q = pr(o), d = pr(ei), L = Math.hypot(d[0], d[1]), an = Math.atan2(-d[1] * s, d[0] * s), r1 = .34 * e, r2 = Math.sqrt(r1 * r1 + ((.6 * e) ** 2 - r1 * r1) * L * L);
      I.push({ z: q[2], f() { x.save(); x.translate(W + q[0] * e, H - q[1] * e); x.rotate(an); x.scale(r2 / r1, 1); const G = x.createRadialGradient(-r1 * .2, -r1 * .3, r1 * .1, 0, 0, r1); const cc = s > 0 ? "194,42,87" : "63,116,220"; G.addColorStop(0, `rgba(${cc},.5)`); G.addColorStop(1, `rgba(${cc},.82)`); x.fillStyle = G; x.beginPath(); x.arc(0, 0, r1, 0, 7); x.fill(); x.restore(); } });
    }); }));
    x.clearRect(0, 0, cv.width, cv.height); I.sort((a, b) => a.z - b.z).forEach(i => i.f());
    c.querySelector(".i-res").innerHTML = `<b>${m.t}</b><br>${m.d}`; c.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === k));
  }
  c.addEventListener("click", ev => { const b = ev.target.closest("[data-m]"); if (b) { k = b.dataset.m; desenha(); } });
  g.oninput = pp.onchange = desenha;
  let o = null; cv.onpointerdown = ev => { o = [ev.clientX, ev.clientY, +g.value, inc]; cv.setPointerCapture(ev.pointerId); };
  cv.onpointermove = ev => { if (!o) return; let v = o[2] + (ev.clientX - o[0]) * .6; v = ((v + 180) % 360 + 360) % 360 - 180; g.value = v; inc = Math.max(-1.4, Math.min(1.4, o[3] + (ev.clientY - o[1]) * .008)); desenha(); };
  cv.onpointerup = cv.onpointercancel = () => { o = null; };
  desenha();
}

/* ---------- 3.2: Newman do butano ---------- */
function newman(el) {
  const c = caixa(el, "Gire a ligação C2–C3 do butano", "Mova o controle e veja a projeção de Newman e a energia mudarem juntas.");
  const E = p => { const r = p * Math.PI / 180; return A0 + A1 * Math.cos(r) + A2 * Math.cos(2 * r) + A3 * Math.cos(3 * r); };
  // série ajustada a E(0)=19, E(60)=3,8, E(120)=15, E(180)=0 kJ/mol
  const [e0, e1, e2, e3] = [19, 3.8, 15, 0], A0 = (e0 + 2 * e1 + 2 * e2 + e3) / 6, A1 = (e0 + e1 - e2 - e3) / 3, A2 = (e0 - e1 - e2 + e3) / 3, A3 = (e0 - 2 * e1 + 2 * e2 - e3) / 6;
  c.innerHTML = `<div class="i-duas"><svg viewBox="0 0 250 230" class="i-svg" role="img" aria-label="Projeção de Newman"></svg><svg viewBox="0 0 400 230" class="i-svg" role="img" aria-label="Energia em função do ângulo"></svg></div>
  <label>Ângulo entre os grupos CH₃: <output></output><input type="range" min="0" max="360" step="5" value="60"></label><div class="i-bts">${[[0, "0° sin"], [60, "60° gauche"], [120, "120° eclipsada"], [180, "180° anti"]].map(([a, t]) => `<button class="bt mini" data-a="${a}">${t}</button>`).join("")}</div><p class="i-res" aria-live="polite"></p>`;
  const [s1, s2] = c.querySelectorAll("svg"), r = c.querySelector("input"), X = p => 48 + p * .94, Y = e => 190 - e * 8;
  let curva = "M"; for (let p = 0; p <= 360; p += 4) curva += `${p ? "L" : ""}${X(p).toFixed(1)} ${Y(E(p)).toFixed(1)}`;
  function d() {
    const a = +r.value, ecl = a % 120 === 0; let h = "";
    [0, 120, 240].forEach((b, i) => { const q = (a + b + (ecl ? 9 : 0)) * Math.PI / 180, p = arco(q, 38, 125, 115), u = arco(q, 74, 125, 115), t = arco(q, 92, 125, 115), cor = i ? "currentColor" : "var(--area)"; h += `<path d="M${p}L${u}" stroke="${cor}" stroke-width="3"/>` + T(t[0], t[1] + 5, i ? "H" : "CH₃", { c: cor, w: i ? 400 : 700, z: 15 }); });
    h += `<circle cx="125" cy="115" r="38" fill="var(--papel)" stroke="currentColor" stroke-width="2.5"/>`;
    [0, 120, 240].forEach((b, i) => { const q = b * Math.PI / 180, u = arco(q, 74, 125, 115), t = arco(q, 92, 125, 115); h += `<path d="M125 115L${u}" stroke="currentColor" stroke-width="3"/>` + T(t[0] - (ecl ? 11 : 0), t[1] + 5, i ? "H" : "CH₃", { w: i ? 400 : 700, z: 15 }); });
    s1.innerHTML = h + `<circle cx="125" cy="115" r="4.5"/>`;
    s2.innerHTML = `<path d="M48 20V200H390" fill="none" stroke="currentColor" stroke-width="1.5"/>${[0, 60, 120, 180, 240, 300, 360].map(p => T(X(p), 218, p + "°", { z: 12 })).join("")}${[0, 5, 10, 15, 20].map(e => T(40, Y(e) + 4, e, { z: 12, a: "end" })).join("")}${T(54, 16, "kJ/mol", { z: 12, a: "start" })}<path d="${curva}" fill="none" stroke="var(--area)" stroke-width="3"/><circle cx="${X(a)}" cy="${Y(E(a))}" r="8" fill="var(--caneta)" stroke="var(--papel)" stroke-width="2.5"/>`;
    const b = Math.min(a, 360 - a), N = b < 20 ? ["Eclipsada sin", "Os dois CH₃ se sobrepõem. É a conformação de maior energia."] : b <= 85 && b >= 35 ? ["Região gauche", "Alternada, mas com os CH₃ vizinhos: sobra repulsão estérica."] : b >= 95 && b <= 145 ? ["Região eclipsada", "Cada CH₃ fica sobre um H: máximo local de energia."] : b > 155 ? ["Região anti", "Alternada, com os CH₃ em lados opostos. É o mínimo de energia."] : ["Entre duas conformações", "A molécula passa por aqui, mas não se demora."];
    c.querySelector("output").textContent = a + "°"; c.querySelector(".i-res").innerHTML = `<b>${N[0]}: ${num(Math.max(0, E(a)))} kJ/mol acima da anti.</b> ${N[1]}`;
    r.setAttribute("aria-valuetext", a + " graus, " + N[0]);
  }
  r.oninput = d; c.addEventListener("click", ev => { const b = ev.target.closest("[data-a]"); if (b) { r.value = b.dataset.a; d(); } }); d();
}

/* ---------- 3.2: cadeiras dissubstituídas ---------- */
function cadeira(el) {
  const c = caixa(el, "Qual cadeira vence?", "Monte um cicloexano dissubstituído e compare as duas cadeiras.");
  const V = { CH3: ["CH₃", 7.3], Cl: ["Cl", 2], Br: ["Br", 2], OH: ["OH", 4], iPr: ["<i>i</i>-Pr", 9], Ph: ["Ph", 12], tBu: ["<i>t</i>-Bu", 20] }, op = [["CH3", "CH₃"], ["OH", "OH"], ["Cl", "Cl"], ["Br", "Br"], ["iPr", "isopropila"], ["Ph", "fenila"], ["tBu", "terc-butila"]];
  c.innerHTML = `<form class="i-form">${escolha("a", "Grupo 1", op, "tBu")}${escolha("b", "Grupo 2", op, "CH3")}${escolha("p", "Posições", [["1", "1,2"], ["2", "1,3"], ["3", "1,4"]], "3")}${escolha("r", "Relação", [["c", "cis"], ["t", "trans"]], "c")}</form><div class="i-duas i-par"></div><p class="i-res" aria-live="polite"></p>`;
  const f = c.querySelector("form"), Q = [[0, 36], [24, 0], [78, 14], [124, 0], [100, 36], [46, 22]].map(([x, y]) => [x * 1.35 + 62, y * 1.35 + 66]), D = [[-54, -14], [-46, 14], [24, -36], [54, 14], [46, -14], [-24, 36]];
  const nome = g => op.find(o => o[0] === g)[1];
  function svg(l) { // l: [[vértice, "a"|"e", grupo]]
    let h = Q.map((p, i) => `<path d="M${p}L${Q[(i + 1) % 6]}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`).join("");
    l.forEach(([i, t, g]) => { const p = Q[i], up = i % 2 ? -1 : 1, d = t === "a" ? [0, up] : D[i].map(v => v / Math.hypot(...D[i])), u = [p[0] + d[0] * 40, p[1] + d[1] * 40], cor = t === "a" ? "var(--errado)" : "var(--certo)"; h += `<path d="M${p}L${u}" stroke="${cor}" stroke-width="3" stroke-linecap="round"/>` + T(u[0] + d[0] * 17, u[1] + d[1] * 12 + 5, V[g][0].replace(/<\/?i>/g, ""), { c: cor, w: 700, z: 16 }); });
    return `<svg viewBox="0 0 290 190" class="i-svg" role="img" aria-label="${l.map(x => nome(x[2]) + (x[1] === "a" ? " axial" : " equatorial")).join(", ")}">${h}</svg>`;
  }
  function d() {
    const a = f.a.value, b = f.b.value, k = +f.p.value, cis = f.r.value === "c", i2 = (3 + k) % 6;
    // grupo 1 no vértice 3, em que axial aponta para cima. "para cima" em i2: axial se ímpar, equatorial se par
    const t2 = s => s === "cima" ? (i2 % 2 ? "a" : "e") : (i2 % 2 ? "e" : "a"), A = [[3, "a", a], [i2, t2(cis ? "cima" : "baixo"), b]], B = [[3, "e", a], [i2, t2(cis ? "baixo" : "cima"), b]];
    const en = l => l.reduce((s, x) => s + (x[1] === "a" ? V[x[2]][1] : 0), 0), eA = en(A), eB = en(B), dif = Math.abs(eA - eB), pc = 100 / (1 + Math.exp(-dif * 1000 / (8.314 * 298)));
    const lim = [A, B].some(l => l.some(x => x[1] === "a" && x[2] === "tBu")) ? "mais de " : "", j = (l, e) => `<figure>${svg(l)}<figcaption>${l.map(x => `${V[x[2]][0]} ${x[1] === "a" ? "axial" : "equatorial"}`).join(", ")}<br><b>Custo: ${l.some(x => x[1] === "a" && x[2] === "tBu") ? "mais de " : ""}${num(e)} kJ/mol</b></figcaption></figure>`;
    c.querySelector(".i-par").innerHTML = j(A, eA) + j(B, eB);
    const am = [A, B].find(l => k === 2 && cis && l.every(x => x[1] === "a")), nm = `${cis ? "<i>cis</i>" : "<i>trans</i>"}-1,${k + 1}`;
    c.querySelector(".i-res").innerHTML = dif < .01 ? `<b>${nm}: as duas cadeiras têm a mesma energia.</b> Cada uma tem a mesma soma de grupos axiais, 50% de cada.` : `<b>${nm}: vence a cadeira da ${eA < eB ? "esquerda" : "direita"}</b>, por ${lim}${num(dif)} kJ/mol. A 25 °C, ela é ${pc > 99.9 ? "mais de 99,9" : "cerca de " + num(pc, pc >= 99 ? 1 : 0)}% da mistura.${am ? " Na outra, os dois grupos axiais ainda colidem entre si, então a diferença real é maior que a soma." : ""}${k === 1 ? " Em 1,2 a conta ignora a interação gauche entre os dois grupos." : ""}`;
  }
  f.onchange = d; d();
}

/* ---------- 3.3: SN1, SN2, E1, E2 ---------- */
function decide(el) {
  const c = caixa(el, "SN1, SN2, E1 ou E2?", "Escolha o substrato e o reagente. O quadro mostra o caminho principal e o motivo.");
  c.innerHTML = `<form class="i-form">${escolha("s", "Haleto", [["0", "metila"], ["1", "primário"], ["2", "secundário"], ["3", "terciário"], ["b", "benzílico secundário"]], "2")}${escolha("n", "Reagente", [["nu", "nucleófilo forte, base fraca (CN⁻, I⁻, N₃⁻)"], ["bf", "base forte (HO⁻, EtO⁻)"], ["bv", "base volumosa (t-BuO⁻)"], ["fr", "fraco (H₂O, ROH)"]], "nu")}${escolha("v", "Solvente", [["ap", "polar aprótico (DMSO, acetona)"], ["pr", "polar prótico (água, etanol)"]], "ap")}</form><div class="i-quadro" aria-live="polite"></div>`;
  const f = c.querySelector("form"), K = {
    SN2: ["S~N~2", "v = k[RX][Nu]", "inversão no carbono atacado", "nenhum; uma etapa só"], SN1: ["S~N~1", "v = k[RX]", "racemização, com leve excesso de inversão", "carbocátion, que pode se rearranjar"],
    E2: ["E2", "v = k[RX][base]", "H e grupo de saída antiperiplanares", "nenhum; uma etapa só"], SNE: ["S~N~1 com E1", "v = k[RX]", "racemização; o alceno segue Zaitsev", "carbocátion, comum aos dois caminhos"], NAO: ["Quase não reage", "–", "–", "–"] };
  function d() {
    const s = f.s.value, r = f.n.value, v = f.v.value; if (r === "fr") { f.v.value = "pr"; f.v.disabled = true; } else f.v.disabled = false;
    let k, m;
    if (r === "fr") [k, m] = s === "0" || s === "1" ? ["NAO", "O nucleófilo é fraco demais para S~N~2, e o carbocátion é instável demais para S~N~1."] : s === "2" ? ["SNE", "Possível, mas lento: o carbocátion secundário é pouco estável. Calor favorece a E1."] : s === "3" ? ["SNE", "O carbocátion terciário se forma bem em solvente prótico. Calor favorece a E1."] : ["SN1", "O anel estabiliza o carbocátion por ressonância. É o caso de 2022/1, questão 44, reação 3."];
    else if (r === "nu") [k, m] = s === "3" ? ["SN1", v === "pr" ? "Três grupos bloqueiam o ataque por trás. Resta a saída prévia do haleto, que o solvente prótico favorece." : "Três grupos bloqueiam a S~N~2, e o solvente aprótico não ajuda a formar o carbocátion. A reação é lenta."] : ["SN2", (s === "2" ? "O impedimento é moderado, e a base fraca não provoca eliminação." : s === "b" ? "A posição benzílica também acelera a S~N~2, porque o anel estabiliza o estado de transição." : "Carbono pouco impedido e nucleófilo forte: caso ideal.") + (v === "pr" ? " Em solvente prótico o ânion fica solvatado e a reação perde velocidade." : " O solvente aprótico deixa o ânion livre e acelera a reação.")];
    else if (r === "bf") [k, m] = s === "0" ? ["SN2", "Metila não tem carbono β, então não pode eliminar."] : s === "1" ? ["SN2", "Com pouco impedimento, substituir é mais rápido que eliminar. Calor aumenta a parcela de E2."] : s === "2" ? ["E2", "A base forte arranca o H β, e a S~N~2 fica como caminho secundário. A banca às vezes pede só a estereoquímica da S~N~2, como em 2021/1, questão 15."] : s === "3" ? ["E2", "A S~N~2 é impossível, e a base forte elimina antes de o haleto sair sozinho. Produto de Zaitsev."] : ["E2", "Se houver H β, a dupla formada fica conjugada com o anel, o que favorece a eliminação. A S~N~2 compete."];
    else [k, m] = s === "0" ? ["SN2", "Sem carbono β não há eliminação, mesmo com base volumosa."] : ["E2", s === "1" ? "O volume impede o ataque ao carbono: a base prefere arrancar um H." : s === "b" ? "O volume impede o ataque ao carbono. O único H β disponível define o alceno, conjugado com o anel." : "O volume impede o ataque ao carbono e leva ao alceno **menos** substituído (Hofmann)."];
    const q = K[k]; c.querySelector(".i-quadro").innerHTML = `<p class="i-grande">${sub(q[0])}</p><p>${sub(m).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>${k === "NAO" ? "" : `<dl><dt>Velocidade</dt><dd>${q[1]}</dd><dt>Estereoquímica</dt><dd>${q[2]}</dd><dt>Intermediário</dt><dd>${q[3]}</dd></dl>`}`;
  }
  f.onchange = d; d();
}

/* ---------- 3.3: orientação na SEAr ---------- */
function anel(el) {
  const c = caixa(el, "Onde entra o próximo grupo?", "Escolha o grupo que já está no anel. As posições preferidas ficam preenchidas.");
  const G = [["NH2", "NH₂", "op", 2, "O N tem par livre e doa por ressonância. Ativa muito: com Br₂, entra até três vezes sem catalisador."], ["OH", "OH", "op", 2, "O par livre do O estabiliza o íon arênio em orto e para. Nitra cerca de 1000 vezes mais rápido que o benzeno."], ["OCH3", "OCH₃", "op", 2, "Mesmo raciocínio do OH: o par livre do O doa por ressonância."], ["CH3", "CH₃", "op", 1, "Não tem par livre, mas doa por hiperconjugação. Nitra cerca de 25 vezes mais rápido que o benzeno."], ["Cl", "Cl", "op", -1, "Caso especial: retira por indução (desativa) e doa por ressonância (orienta). Nitra cerca de 30 vezes mais devagar que o benzeno."], ["CHO", "CHO", "m", -2, "O carbono da C=O é positivo e retira elétrons. O ataque em orto e para poria carga positiva ao lado dele."], ["CN", "CN", "m", -2, "O carbono da nitrila é positivo e retira elétrons."], ["CCl3", "CCl₃", "m", -2, "Parece alquila, mas os três Cl puxam elétrons. Caiu em 2021/1, questão 44."], ["NO2", "NO₂", "m", -3, "O N tem carga positiva. É dos desativantes mais fortes: a nitração é milhões de vezes mais lenta."]];
  c.innerHTML = `<div class="i-bts" role="group" aria-label="Grupo no anel">${G.map(g => `<button class="bt mini" data-g="${g[0]}">${g[1]}</button>`).join("")}</div><div class="i-duas"><svg viewBox="0 0 300 250" class="i-svg" role="img"></svg><div><p class="i-res" aria-live="polite"></p></div></div>`;
  function d(k) {
    const g = G.find(z => z[0] === k), P = [0, 1, 2, 3, 4, 5].map(i => arco(i * Math.PI / 3, 68, 150, 138)), at = g[2] === "op" ? [1, 3, 5] : [2, 4];
    let h = P.map((p, i) => `<path d="M${p}L${P[(i + 1) % 6]}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`).join("") + `<circle cx="150" cy="138" r="40" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M${P[0]}L150 42" stroke="currentColor" stroke-width="3"/>` + T(150, 32, g[1], { w: 700, z: 20, c: "var(--area)" });
    [1, 2, 3, 4, 5].forEach(i => { const p = arco(i * Math.PI / 3, 68, 150, 138), u = arco(i * Math.PI / 3, 104, 150, 138), on = at.includes(i); h += `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${on ? "var(--area)" : "var(--papel)"}" stroke="${on ? "var(--area)" : "currentColor"}" stroke-width="2"/>` + T(u[0], u[1] + 5, i === 3 ? "para" : i % 2 ? "orto" : "meta", { w: on ? 700 : 400, z: 15, c: on ? "var(--area)" : "currentColor" }); });
    const s = c.querySelector("svg"); s.innerHTML = h; s.setAttribute("aria-label", `Anel com ${g[1]}: orienta ${g[2] === "op" ? "orto e para" : "meta"}`);
    c.querySelector(".i-res").innerHTML = `<b>${g[3] > 0 ? "Ativa" + (g[3] > 1 ? " muito" : " pouco") : "Desativa" + (g[3] < -2 ? " muito" : g[3] === -1 ? " pouco" : "")} o anel e orienta ${g[2] === "op" ? "orto/para" : "meta"}.</b><br>${g[4]}`;
    c.querySelectorAll("[data-g]").forEach(b => b.setAttribute("aria-pressed", b.dataset.g === k));
  }
  c.addEventListener("click", ev => { const b = ev.target.closest("[data-g]"); if (b) d(b.dataset.g); }); d("CH3");
}

/* ---------- 3.4: equilíbrio ácido-base ---------- */
function pka(el) {
  const c = caixa(el, "A reação anda?", "Escolha um ácido e uma base. O lado de ácido e base mais fracos sempre vence.");
  const AC = [["ácido trifluoroacético", "CF₃COOH", .2, "CF₃COO⁻"], ["ácido benzoico", "PhCOOH", 4.2, "PhCOO⁻"], ["ácido acético", "CH₃COOH", 4.8, "CH₃COO⁻"], ["4-nitrofenol", "O₂N–C₆H₄–OH", 7.1, "O₂N–C₆H₄–O⁻"], ["fenol", "PhOH", 10, "PhO⁻"], ["etanotiol", "EtSH", 10.5, "EtS⁻"], ["água", "H₂O", 15.7, "HO⁻"], ["etanol", "EtOH", 16, "EtO⁻"], ["acetona", "CH₃COCH₃", 19.3, "CH₃COCH₂⁻"], ["etino", "HC≡CH", 25, "HC≡C⁻"]];
  const BA = [["acetato", "CH₃COO⁻", 4.8, "CH₃COOH"], ["bicarbonato", "HCO₃⁻", 6.4, "H₂CO₃"], ["amônia", "NH₃", 9.2, "NH₄⁺"], ["fenóxido", "PhO⁻", 10, "PhOH"], ["trietilamina", "Et₃N", 10.8, "Et₃NH⁺"], ["hidróxido", "HO⁻", 15.7, "H₂O"], ["etóxido", "EtO⁻", 16, "EtOH"], ["amideto", "NH₂⁻", 38, "NH₃"], ["butil-lítio", "Bu⁻ Li⁺", 50, "BuH"]];
  c.innerHTML = `<form class="i-form">${escolha("a", "Ácido", AC.map((a, i) => [String(i), `${a[0]} (${num(a[2])})`]), "9")}${escolha("b", "Base", BA.map((a, i) => [String(i), a[0]]), "7")}</form><p class="i-eq"></p><svg viewBox="0 0 620 104" class="i-svg i-regua" role="img" aria-label="Régua de pKa"></svg><p class="i-res" aria-live="polite"></p>`;
  const f = c.querySelector("form"), X = p => 30 + p * 11;
  function d() {
    const a = AC[f.a.value], b = BA[f.b.value], k = b[2] - a[2], dir = k > 2 ? "⟶" : k < -2 ? "⟵" : "⇌";
    c.querySelector(".i-eq").innerHTML = `<span>${a[1]} + ${b[1]}</span><span class="i-seta">${dir}</span><span>${a[3]} + ${b[3]}</span>`;
    const pt = (p, t, y, cor) => `<circle cx="${X(p)}" cy="52" r="8" fill="${cor}"/><path d="M${X(p)} ${y < 52 ? 42 : 62}V${y < 52 ? y + 6 : y - 14}" stroke="${cor}" stroke-width="2"/>` + T(Math.max(70, Math.min(550, X(p))), y, t, { c: cor, w: 700, z: 14 });
    c.querySelector("svg").innerHTML = `<path d="M30 52H580" stroke="currentColor" stroke-width="2"/>${[0, 10, 20, 30, 40, 50].map(p => `<path d="M${X(p)} 47v10" stroke="currentColor" stroke-width="2"/>` + T(X(p), 74, p, { z: 12 })).join("")}${T(588, 57, "pKa", { z: 13, a: "start" })}${pt(a[2], `reage: ${a[1]}, ${num(a[2])}`, 20, "var(--caneta)")}${pt(b[2], `forma-se: ${b[3]}, ${num(b[2])}`, 98, "var(--area)")}`;
    const ex = num(Math.abs(k)).replace(",0", "");
    c.querySelector(".i-res").innerHTML = `<b>K = 10<sup>${num(b[2])} – ${num(a[2])}</sup> = 10<sup>${k < 0 ? "–" : ""}${ex}</sup>.</b> ${Math.abs(k) < .05 ? "Ácidos de mesma força: o equilíbrio fica no meio." : k > 2 ? "A base desprotona bem esse ácido: o ácido formado é mais fraco que o que reagiu." : k > 0 ? "Favorece um pouco os produtos, mas sobra reagente." : k > -2 ? "Favorece um pouco os reagentes. Sobra pouca base conjugada." : "Praticamente não anda: a base é fraca demais para esse ácido."}`;
  }
  f.onchange = d; d();
}
/* ---------- apoio para gráficos ---------- */
const CORES = ["var(--errado)", "var(--caneta)", "var(--certo)", "var(--aviso)"];
// eixos simples: devolve funções de escala e o desenho da moldura
function eixos(o) {
  const L = o.l || 52, R = o.w - 14, TP = 14, B = o.h - 40, X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (R - L), Y = v => B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (B - TP);
  const m = `<path d="M${L} ${TP}V${B}H${R}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
    (o.tx || []).map(v => `<path d="M${X(v)} ${B}v5" stroke="currentColor"/>` + T(X(v), B + 18, o.fx ? o.fx(v) : v, { z: 12 })).join("") +
    (o.ty || []).map(v => `<path d="M${L} ${Y(v)}h-5" stroke="currentColor"/>` + T(L - 8, Y(v) + 4, o.fy ? o.fy(v) : v, { z: 12, a: "end" })).join("") +
    T((L + R) / 2, o.h - 4, o.nx, { z: 13 }) + `<text transform="translate(13 ${(TP + B) / 2}) rotate(-90)" text-anchor="middle" font-size="13" fill="currentColor">${o.ny}</text>`;
  const curva = (f, c, n, ex) => { const p = []; for (let i = 0; i <= (n || 160); i++) { const v = o.x[0] + (o.x[1] - o.x[0]) * i / (n || 160), y = f(v); if (isFinite(y)) p.push(X(v).toFixed(1) + " " + Y(Math.max(o.y[0], Math.min(o.y[1], y))).toFixed(1)); } return `<path d="M${p.join("L")}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" ${ex || ""}/>`; };
  return { X, Y, L, R, TP, B, m, curva };
}
const faixa = (nome, rot, min, max, passo, val) => `<label>${rot} <output data-o="${nome}"></output><input type="range" name="${nome}" min="${min}" max="${max}" step="${passo}" value="${val}"></label>`;
const sinal = (x, c) => (x < 0 ? "–" : "+") + num(Math.abs(x), c);

/* ---------- 5.1: ΔG = ΔH – TΔS ---------- */
function gibbs(el) {
  const c = caixa(el, "Quando a reação é espontânea?", "Mude ΔH, ΔS e a temperatura. Abaixo da linha do zero, a reação anda sozinha.");
  c.innerHTML = `<div class="i-bts">${[["Combustão", -200, 100], ["Nunca", 120, -150], ["Só a frio", -90, -200], ["Só a quente", 130, 250]].map(b => `<button class="bt mini" data-h="${b[1]}" data-s="${b[2]}">${b[0]}</button>`).join("")}</div>
  <div class="i-duas"><svg viewBox="0 0 420 270" class="i-svg" role="img" aria-label="Energia livre contra temperatura"></svg><div>${faixa("h", "ΔH (kJ/mol)", -200, 200, 10, 130)}${faixa("s", "ΔS (J/K·mol)", -300, 300, 10, 250)}${faixa("t", "Temperatura (K)", 100, 1000, 10, 300)}</div></div><p class="i-res" aria-live="polite"></p>`;
  const q = n => c.querySelector(`[name=${n}]`), o = n => c.querySelector(`[data-o=${n}]`);
  function d() {
    const h = +q("h").value, s = +q("s").value, t = +q("t").value, G = x => h - x * s / 1000, g = G(t);
    o("h").textContent = sinal(h, 0); o("s").textContent = sinal(s, 0); o("t").textContent = t;
    const e = eixos({ w: 420, h: 270, x: [0, 1000], y: [-400, 400], tx: [0, 250, 500, 750, 1000], ty: [-400, -200, 0, 200, 400], fy: v => String(v).replace("-", "–"), nx: "Temperatura (K)", ny: "ΔG (kJ/mol)", l: 62 });
    const te = s ? 1000 * h / s : -1;
    c.querySelector("svg").innerHTML = `<rect x="${e.L}" y="${e.Y(0)}" width="${e.R - e.L}" height="${e.B - e.Y(0)}" fill="var(--certo-f)"/>${e.m}<path d="M${e.L} ${e.Y(0)}H${e.R}" stroke="currentColor" stroke-dasharray="5 4"/>${T(e.R - 6, e.B - 8, "espontânea", { a: "end", z: 13 })}${e.curva(G, "var(--area)", 2)}<path d="M${e.X(t)} ${e.B}V${e.Y(g)}" stroke="var(--caneta)" stroke-dasharray="3 3"/><circle cx="${e.X(t)}" cy="${e.Y(g)}" r="7" fill="var(--caneta)"/>${te > 0 && te < 1000 ? `<circle cx="${e.X(te)}" cy="${e.Y(0)}" r="5" fill="var(--papel)" stroke="currentColor" stroke-width="2"/>` : ""}`;
    const lk = -g * 1000 / (8.314 * t * 2.302585);
    c.querySelector(".i-res").innerHTML = `<b>ΔG = ${sinal(h, 0)} – ${t} × (${sinal(s / 1000, 2)}) = ${sinal(g, 0)} kJ/mol: ${Math.abs(g) < .5 ? "equilíbrio" : g < 0 ? "espontânea" : "não espontânea"}.</b> K = 10<sup>${num(lk, 1).replace("-", "–")}</sup>. ${te > 0 ? `Muda de sentido em ${num(te, 0)} K (ΔH/ΔS). ${h > 0 ? "Espontânea só acima disso." : "Espontânea só abaixo disso."}` : h === 0 && s === 0 ? "" : g < 0 ? "Espontânea em qualquer temperatura." : "Não é espontânea em nenhuma temperatura."}`;
  }
  c.addEventListener("input", d); c.addEventListener("click", ev => { const b = ev.target.closest("[data-h]"); if (b) { q("h").value = b.dataset.h; q("s").value = b.dataset.s; d(); } }); d();
}

/* ---------- 5.2: diatômicas ---------- */
function diatomicas(el) {
  const c = caixa(el, "Monte o diagrama", "Escolha a molécula e a carga. Os elétrons entram de baixo para cima, um em cada orbital degenerado primeiro.");
  const M = [["H₂", 2, 1], ["He₂", 4, 1], ["Li₂", 2, 2], ["Be₂", 4, 2], ["B₂", 6, 2], ["C₂", 8, 2], ["N₂", 10, 2], ["O₂", 12, 3], ["F₂", 14, 3], ["Ne₂", 16, 3]];
  c.innerHTML = `<div class="i-bts" role="group" aria-label="Molécula">${M.map((m, i) => `<button class="bt mini" data-k="${i}">${m[0]}</button>`).join("")}</div><div class="i-bts" role="group" aria-label="Carga">${[[2, "2+"], [1, "1+"], [0, "neutra"], [-1, "1–"], [-2, "2–"]].map(q => `<button class="bt mini" data-q="${q[0]}">${q[1]}</button>`).join("")}</div>
  <div class="i-duas"><svg viewBox="0 0 320 300" class="i-svg" style="max-height:20rem" role="img" aria-label="Diagrama de orbitais moleculares"></svg><div class="i-quadro" aria-live="polite"></div></div>`;
  let k = 7, q = 0;
  function d() {
    const m = M[k], ne = Math.max(0, m[1] - q);
    // [rótulo, ligante(+1)/antiligante(-1), nº de orbitais, altura]
    const O = m[2] === 1 ? [["σ", "1s", 1, 1, 210], ["σ*", "1s", -1, 1, 90]] : m[2] === 2 ? [["σ", "2s", 1, 1, 270], ["σ*", "2s", -1, 1, 222], ["π", "2p", 1, 2, 160], ["σ", "2p", 1, 1, 128], ["π*", "2p", -1, 2, 66], ["σ*", "2p", -1, 1, 26]] : [["σ", "2s", 1, 1, 270], ["σ*", "2s", -1, 1, 222], ["σ", "2p", 1, 1, 164], ["π", "2p", 1, 2, 130], ["π*", "2p", -1, 2, 66], ["σ*", "2p", -1, 1, 26]];
    let r = ne, L = 0, A = 0, des = 0, g = "";
    O.forEach(([s, o, b, n, y]) => {
      const e = Math.min(r, 2 * n); r -= e; b > 0 ? L += e : A += e;
      const oc = Array.from({ length: n }, (_, i) => e > i ? (e > n + i ? 2 : 1) : 0); des += oc.filter(v => v === 1).length;
      const cor = b > 0 ? "var(--certo)" : "var(--errado)";
      oc.forEach((v, i) => { const x = n === 1 ? 150 : 108 + 84 * i; g += `<path d="M${x - 32} ${y}h64" stroke="${cor}" stroke-width="3.5"/>`; if (v > 0) g += `<path d="M${x - (v > 1 ? 8 : 0)} ${y - 4}v-20m-4 6l4-6 4 6" fill="none" stroke="currentColor" stroke-width="2"/>`; if (v > 1) g += `<path d="M${x + 8} ${y - 24}v20m-4-6l4 6 4-6" fill="none" stroke="currentColor" stroke-width="2"/>`; });
      g += `<text x="246" y="${y + 5}" font-size="15" fill="${cor}" font-weight="700">${s}<tspan font-size="11" dy="4">${o}</tspan></text>`;
    });
    c.querySelector("svg").innerHTML = g;
    const od = (L - A) / 2, nome = m[0] + ({ "2": "²⁺", "1": "⁺", "0": "", "-1": "⁻", "-2": "²⁻" })[q];
    c.querySelector(".i-quadro").innerHTML = `<p class="i-grande">${nome}</p><p class="i-res">${r > 0 ? "Elétrons demais para esses orbitais." : od > 0 ? `Ligação de ordem <b>${num(od, od % 1 ? 1 : 0)}</b>, ${des ? `<b>paramagnética</b> (${des} elétron${des > 1 ? "s" : ""} desemparelhado${des > 1 ? "s" : ""}).` : "<b>diamagnética</b>."}` : "Ordem zero: a espécie <b>não se mantém unida</b> nesse modelo."}</p><dl><dt>Elétrons de valência</dt><dd>${ne}</dd><dt>Em ligantes</dt><dd>${L}</dd><dt>Em antiligantes</dt><dd>${A}</dd><dt>Conta</dt><dd>(${L} – ${A})/2 = ${num(od, 1)}</dd></dl>`;
    c.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === k)); c.querySelectorAll("[data-q]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.q === q));
  }
  c.addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; if (b.dataset.k) k = +b.dataset.k; if (b.dataset.q) q = +b.dataset.q; d(); }); d();
}

/* ---------- 5.3: reações consecutivas ---------- */
function consecutivas(el) {
  const c = caixa(el, "Quem é a etapa lenta?", "Mude a razão entre as constantes e veja quanto do intermediário B se acumula.");
  c.innerHTML = `<svg viewBox="0 0 560 280" class="i-svg" role="img" aria-label="Concentrações de A, B e C contra o tempo"></svg>${faixa("r", "Razão k₁/k₂:", -2, 2, .1, 0)}<div class="i-bts">${[[-1.7, "k₁ ≪ k₂"], [0, "k₁ = k₂"], [1.7, "k₁ ≫ k₂"]].map(b => `<button class="bt mini" data-r="${b[0]}">${b[1]}</button>`).join("")}</div><p class="i-res" aria-live="polite"></p>`;
  const f = c.querySelector("[name=r]");
  function d() {
    const z = Math.pow(10, +f.value), lenta = Math.min(1, z), K2 = 1 / lenta, K1 = z / lenta, a = t => Math.exp(-K1 * t), b = t => Math.abs(z - 1) < .03 ? K1 * t * Math.exp(-K1 * t) : K1 / (K2 - K1) * (Math.exp(-K1 * t) - Math.exp(-K2 * t)), cc = t => 1 - a(t) - b(t);
    const e = eixos({ w: 560, h: 280, x: [0, 6], y: [0, 1], tx: [0, 1, 2, 3, 4, 5, 6], ty: [0, .5, 1], fy: v => num(v, 1), nx: "tempo (em unidades de 1/k da etapa lenta)", ny: "concentração" });
    const tm = Math.abs(z - 1) < .03 ? 1 / K1 : Math.log(K1 / K2) / (K1 - K2), bm = b(tm);
    c.querySelector("svg").innerHTML = e.m + e.curva(a, CORES[1], 300) + e.curva(b, CORES[0], 300) + e.curva(cc, CORES[2], 300) + `<circle cx="${e.X(tm)}" cy="${e.Y(bm)}" r="5" fill="${CORES[0]}"/>` + [["A", CORES[1]], ["B", CORES[0]], ["C", CORES[2]]].map(([t, k], i) => `<path d="M${390 + i * 56} 118h20" stroke="${k}" stroke-width="4"/>` + T(420 + i * 56, 123, t, { c: k, w: 700, z: 16 })).join("");
    c.querySelector("[data-o=r]").textContent = z < 10 ? num(z, z < .1 ? 3 : 2) : num(z, 0);
    c.querySelector(".i-res").innerHTML = `<b>B chega no máximo a ${num(bm * 100, 0)}% de [A]₀.</b> ` + (z < .2 ? "A primeira etapa é a lenta. B é consumido assim que se forma, e vale a aproximação do estado estacionário: [C] = [A]₀(1 – e<sup>–k₁t</sup>)." : z > 5 ? "A segunda etapa é a lenta. A vira B depressa, B se acumula e C aparece no ritmo de k₂." : "As duas etapas têm velocidades parecidas: nenhuma simplificação serve, e é preciso usar a solução completa.");
  }
  f.oninput = d; c.addEventListener("click", ev => { const b = ev.target.closest("[data-r]"); if (b) { f.value = b.dataset.r; d(); } }); d();
}

/* ---------- 1.3: curva de titulação ---------- */
function titula(el) {
  const c = caixa(el, "Curva de titulação", "25,00 mL de ácido ou base 0,100 mol/L com titulante 0,100 mol/L. Arraste o volume e veja o que existe na solução.");
  const S = { hcl: ["HCl com NaOH", [-7]], ac: ["Ácido acético com NaOH", [4.76]], fr: ["Ácido muito fraco (pKa 8) com NaOH", [8]], di: ["Ácido diprótico (pKa 3 e 7) com NaOH", [3, 7]], nh: ["Amônia com HCl", [9.25], 1] };
  const IN = { fe: ["Fenolftaleína", 8.2, 10, "#d6489a"], al: ["Alaranjado de metila", 3.1, 4.4, "#e07b1f"], az: ["Azul de bromotimol", 6, 7.6, "#2f7fd0"] };
  c.innerHTML = `<form class="i-form">${escolha("s", "Titulação", Object.entries(S).map(([k, v]) => [k, v[0]]), "ac")}${escolha("i", "Indicador", Object.entries(IN).map(([k, v]) => [k, v[0]]), "fe")}</form>
  <svg viewBox="0 0 560 300" class="i-svg" style="max-height:19rem" role="img" aria-label="pH contra volume de titulante"></svg>${faixa("v", "Volume adicionado (mL):", 0, 60, .5, 12.5)}<p class="i-res" aria-live="polite"></p>`;
  const f = c.querySelector("form"), rv = c.querySelector("[name=v]");
  function pH(s, V) { // balanço de carga por bissecção
    const pk = s[1], base = s[2], Ct = .1 * 25 / (25 + V), Cb = .1 * V / (25 + V); let lo = -1, hi = 15;
    for (let i = 0; i < 60; i++) {
      const p = (lo + hi) / 2, h = Math.pow(10, -p), oh = 1e-14 / h; let neg, K = pk.map(x => Math.pow(10, -x));
      if (pk.length === 1) { const a = K[0] / (h + K[0]); neg = base ? 0 : a * Ct; if (base) { const pos = (1 - a) * Ct; h + pos - oh - Cb > 0 ? lo = p : hi = p; continue; } }
      else { const D = h * h + h * K[0] + K[0] * K[1]; neg = Ct * (h * K[0] + 2 * K[0] * K[1]) / D; }
      h + Cb - oh - neg > 0 ? lo = p : hi = p;
    }
    return (lo + hi) / 2;
  }
  function d() {
    const s = S[f.s.value], ind = IN[f.i.value], V = +rv.value, di = s[1].length === 2, eq = di ? [25, 50] : [25], e = eixos({ w: 560, h: 300, x: [0, 60], y: [0, 14], tx: [0, 12.5, 25, 37.5, 50], fx: v => num(v, v % 1 ? 1 : 0), ty: [0, 2, 4, 6, 8, 10, 12, 14], nx: "Volume de titulante (mL)", ny: "pH", l: 48 });
    const p = pH(s, V), pe = pH(s, eq[eq.length - 1]);
    c.querySelector("[data-o=v]").textContent = num(V, 1);
    c.querySelector("svg").innerHTML = `<rect x="${e.L}" y="${e.Y(ind[2])}" width="${e.R - e.L}" height="${e.Y(ind[1]) - e.Y(ind[2])}" fill="${ind[3]}" opacity=".22"/>${T(e.R - 4, e.Y((ind[1] + ind[2]) / 2) + 4, "viragem", { a: "end", z: 12 })}` + e.m + eq.map(v => `<path d="M${e.X(v)} ${e.TP}V${e.B}" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/>` + T(e.X(v) + 5, e.TP + 10, "equivalência", { a: "start", z: 11 })).join("") + e.curva(v => pH(s, v), "var(--area)", 480) + `<circle cx="${e.X(V)}" cy="${e.Y(p)}" r="7" fill="var(--caneta)"/>`;
    const A = s[2] ? "NH₃" : di ? "H₂A" : f.s.value === "hcl" ? "H⁺" : "HA", B = s[2] ? "NH₄⁺" : di ? "HA⁻" : f.s.value === "hcl" ? "água e sal" : "A⁻";
    const perto = (a, b) => Math.abs(a - b) < .26; let t;
    if (V === 0) t = `Só ${A} em água.`;
    else if (f.s.value === "hcl") t = V < 25 ? `Sobram ${num(2.5 - V * .1, 2)} mmol de H⁺. Não há tampão.` : V === 25 ? "Equivalência: só água e sal, pH 7." : "Excesso de OH⁻.";
    else if (V === 12.5) t = `<b>Meia titulação:</b> [${A}] = [${B}] e pH = pK${di ? "a1" : "a"}.`;
    else if (di && V === 37.5) t = "<b>Segunda meia titulação:</b> [HA⁻] = [A²⁻] e pH = pKa2.";
    else if (V < 25) t = `Região de tampão: ${A} e ${B}.`;
    else if (V === 25) t = di ? "<b>Primeira equivalência:</b> só HA⁻, anfótero. pH próximo de (pKa1 + pKa2)/2." : `<b>Equivalência:</b> só ${B}, ${s[2] ? "ácido fraco: pH abaixo de 7" : "base fraca: pH acima de 7"}.`;
    else if (di && V < 50) t = "Segundo tampão: HA⁻ e A²⁻."; else if (di && V === 50) t = "<b>Segunda equivalência:</b> só A²⁻, base fraca.";
    else t = s[2] ? "Excesso de H⁺." : "Excesso de OH⁻.";
    const E = eq[eq.length - 1], a = pH(s, E - .5), b = pH(s, E + .5), ok = ind[1] >= Math.min(a, b) - .6 && ind[2] <= Math.max(a, b) + .6 && Math.abs(b - a) > 1.2;
    c.querySelector(".i-res").innerHTML = `<b>pH = ${num(p, 2)}.</b> ${t}<br>pH na equivalência ${di ? "final " : ""}= ${num(pe, 1)}. ${ind[0]} ${ok ? "<b>serve</b>: vira dentro do salto." : "<b>não serve</b>: " + (Math.abs(b - a) <= 1.2 ? "o salto é pequeno demais." : "vira fora do salto.")}`;
  }
  c.addEventListener("input", d); f.onchange = d; f.onsubmit = e => e.preventDefault(); d();
}

/* ---------- 1.4: Kps e solubilidade ---------- */
function kps(el) {
  const c = caixa(el, "Qual sal é mais solúvel?", "Compare dois sais. Kps maior nem sempre significa mais solúvel: a proporção entre os íons conta.");
  const TP = { "11": ["1:1 (AgCl)", 1, 2, "s²"], "12": ["1:2 ou 2:1 (Ag₂CrO₄)", 4, 3, "4s³"], "13": ["1:3 (Fe(OH)₃)", 27, 4, "27s⁴"], "23": ["2:3 (Bi₂S₃)", 108, 5, "108s⁵"] };
  const col = (n, t, v) => `<div><p class="i-res" style="margin:0"><b>Sal ${n}</b></p>${escolha("t" + n, "Proporção", Object.entries(TP).map(([k, x]) => [k, x[0]]), t)}${faixa("p" + n, "pKps:", 4, 40, .1, v)}<p class="i-res" data-r="${n}"></p></div>`;
  c.innerHTML = `<div class="i-duas" style="align-items:start">${col("A", "11", 9.7)}${col("B", "12", 11.95)}</div><svg viewBox="0 0 560 96" class="i-svg" role="img" aria-label="Solubilidades numa escala logarítmica"></svg><p class="i-res" aria-live="polite" data-r="f"></p><div class="i-bts"><button class="bt mini" data-e="11,9.7,12,11.95">AgCl e Ag₂CrO₄</button><button class="bt mini" data-e="11,12,12,12">Mesmo Kps, 2022/1</button><button class="bt mini" data-e="12,11.25,13,38.6">Mg(OH)₂ e Fe(OH)₃</button></div>`;
  const q = n => c.querySelector(`[name=${n}]`), pot = x => { const e = Math.floor(x), m = Math.pow(10, x - e); return `${num(m, 1)} × 10<sup>${String(e).replace("-", "–")}</sup>`; };
  const ls = n => { const t = TP[q("t" + n).value]; return (-q("p" + n).value - Math.log10(t[1])) / t[2]; };
  function d() {
    const a = ls("A"), b = ls("B"), X = v => 30 + (Math.max(-12, Math.min(0, v)) + 12) / 12 * 500;
    for (const n of ["A", "B"]) { c.querySelector(`[data-o=p${n}]`).textContent = num(+q("p" + n).value, 1); const t = TP[q("t" + n).value]; c.querySelector(`[data-r=${n}]`).innerHTML = `Kps = ${pot(-q("p" + n).value)} = ${t[3]}<br><b>s = ${pot(ls(n))} mol/L</b>`; }
    c.querySelector("svg").innerHTML = `<path d="M30 52H530" stroke="currentColor" stroke-width="2"/>` + [-12, -9, -6, -3, 0].map(v => `<path d="M${X(v)} 46v12" stroke="currentColor"/><text x="${X(v)}" y="78" text-anchor="middle" font-size="13" fill="currentColor">10<tspan dy="-5" font-size="10">${String(v).replace("-", "–")}</tspan></text>`).join("") + [[a, "A", "var(--area)", 26], [b, "B", "var(--caneta)", 26]].map(([v, t, k, y], i) => `<circle cx="${X(v)}" cy="52" r="9" fill="${k}"/>` + T(X(v) + (Math.abs(a - b) < .5 ? (i ? 12 : -12) : 0), y, t, { c: k, w: 700, z: 17 })).join("") + T(30, 94, "menos solúvel", { a: "start", z: 12 }) + T(530, 94, "mais solúvel (mol/L)", { a: "end", z: 12 });
    const r = Math.pow(10, Math.abs(a - b)), pa = +q("pA").value, pb = +q("pB").value, mesmo = q("tA").value === q("tB").value;
    c.querySelector("[data-r=f]").innerHTML = Math.abs(a - b) < .01 ? "<b>Mesma solubilidade.</b>" : `<b>O sal ${a > b ? "A" : "B"} é ${r < 1000 ? num(r, r < 10 ? 1 : 0) : pot(Math.log10(r))} vezes mais solúvel.</b> ${!mesmo && Math.abs(pa - pb) > .05 && (a > b) !== (pa < pb) ? "E o Kps dele é <b>menor</b>: por isso não se comparam Kps de tipos diferentes." : mesmo ? "Mesmo tipo de sal: aqui dá para comparar os Kps direto." : Math.abs(pa - pb) <= .05 ? "Os Kps são iguais, e a proporção entre os íons fez toda a diferença." : ""}`;
  }
  c.addEventListener("input", d); c.addEventListener("change", d); c.addEventListener("click", ev => { const b = ev.target.closest("[data-e]"); if (!b) return; const [a, p, t, r] = b.dataset.e.split(","); q("tA").value = a; q("pA").value = p; q("tB").value = t; q("pB").value = r; d(); }); d();
}

/* ---------- 1.5: cromatograma ---------- */
function cromato(el) {
  const c = caixa(el, "Separe os dois picos", "Mude a eficiência, a seletividade e a retenção, e acompanhe a resolução.");
  c.innerHTML = `<svg viewBox="0 0 560 250" class="i-svg" role="img" aria-label="Cromatograma simulado"></svg><div class="i-form">${faixa("n", "Pratos teóricos, N:", 2.7, 4.6, .05, 3.5)}${faixa("a", "Seletividade, α:", 1, 1.5, .01, 1.1)}${faixa("k", "Retenção, k₁:", .2, 10, .1, 3)}</div><p class="i-res" aria-live="polite"></p>`;
  const q = n => +c.querySelector(`[name=${n}]`).value, o = (n, v) => { c.querySelector(`[data-o=${n}]`).textContent = v; };
  function d() {
    const N = Math.round(Math.pow(10, q("n")) / 100) * 100, a = q("a"), k1 = q("k"), k2 = k1 * a, t1 = 1 + k1, t2 = 1 + k2, s1 = t1 / Math.sqrt(N), s2 = t2 / Math.sqrt(N), R = (t2 - t1) / (2 * (s1 + s2)), mx = Math.max(t2 + 5 * s2, 2.5);
    o("n", N.toLocaleString("pt-BR")); o("a", num(a, 2)); o("k", num(k1, 1));
    const g = (t, m, s, h) => h * Math.exp(-((t - m) ** 2) / (2 * s * s)), h = .9 * s1, f = t => g(t, t1, s1, .9) + g(t, t2, s2, h / s2 * 1) + g(t, 1, Math.max(1 / Math.sqrt(N), mx / 600), .2);
    const ts = [0, 1, 2, 3, 4, 5, 6, 7].map(i => i * Math.ceil(mx / 7)).filter(v => v <= mx);
    const e = eixos({ w: 560, h: 250, x: [0, mx], y: [0, 1.15], tx: ts, ty: [], nx: "tempo (em múltiplos do tempo morto)", ny: "sinal", l: 30 });
    c.querySelector("svg").innerHTML = e.m + e.curva(t => g(t, t1, s1, .9), "var(--caneta)", 900, 'opacity=".45"') + e.curva(t => g(t, t2, s2, h / s2), "var(--certo)", 900, 'opacity=".45"') + e.curva(f, "var(--area)", 1100) + T(e.X(1), e.Y(.26), "tM", { z: 12 });
    c.querySelector(".i-res").innerHTML = `<b>Resolução = ${num(R, 2)}: ${R >= 1.5 ? "separação completa" : R >= 1 ? "quase separados, cerca de 2% de sobreposição" : R >= .5 ? "picos parcialmente juntos" : "praticamente um pico só"}.</b> ${a < 1.005 ? "Com α = 1, nenhuma coluna separa: os dois compostos se comportam igual." : R >= 1.5 ? "Retenção ou coluna além disso só aumentam o tempo de análise." : k1 < 1 ? "A retenção está baixa: use um eluente mais fraco para aumentar k." : `Para chegar a 1,5 só com N, seriam precisos ${(Math.round(N * (1.5 / R) ** 2 / 100) * 100).toLocaleString("pt-BR")} pratos. Aumentar α costuma ser mais fácil.`}`;
  }
  c.addEventListener("input", d); d();
}

/* ---------- 2.2: células unitárias em 3D ---------- */
function celula(el) {
  const c = caixa(el, "Gire a célula unitária", "Arraste a figura ou use o controle. Marque os vizinhos para ver a coordenação de um íon.");
  const cfc = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]], tet = [[.25, .25, .25], [.75, .75, .25], [.75, .25, .75], [.25, .75, .75]], tet2 = [[.75, .75, .75], [.25, .25, .75], [.25, .75, .25], [.75, .25, .25]];
  const M = {
    nacl: ["NaCl", cfc, [[.5, .5, .5], [.5, 0, 0], [0, .5, 0], [0, 0, .5]], "Cl⁻", "Na⁺", .5, [.5, .5, .5], "b", "6:6. Cl⁻ em cfc, Na⁺ em todos os interstícios octaédricos. 4 fórmulas por célula."],
    cscl: ["CsCl", [[0, 0, 0]], [[.5, .5, .5]], "Cl⁻", "Cs⁺", .867, [.5, .5, .5], "b", "8:8. Cl⁻ nos vértices, Cs⁺ no centro do cubo. 1 fórmula por célula. Não é ccc: os íons são diferentes."],
    zns: ["ZnS (blenda)", cfc, tet, "S²⁻", "Zn²⁺", .434, [.25, .25, .25], "b", "4:4. S²⁻ em cfc, Zn²⁺ em metade dos interstícios tetraédricos. 4 fórmulas por célula."],
    caf2: ["CaF₂ (fluorita)", cfc, [...tet, ...tet2], "Ca²⁺", "F⁻", .434, [.5, .5, 0], "a", "8:4. Ca²⁺ em cfc, F⁻ em todos os interstícios tetraédricos. Cada Ca²⁺ tem 8 vizinhos, e cada F⁻, 4."]
  };
  c.innerHTML = `<div class="i-bts" role="group" aria-label="Estrutura">${Object.entries(M).map(([k, m]) => `<button class="bt mini" data-m="${k}">${m[0]}</button>`).join("")}</div><div class="i-duas"><canvas width="720" height="640" role="img" aria-label="Célula unitária tridimensional"></canvas><div><p class="i-res" aria-live="polite"></p><p class="i-res i-leg"></p><label>Girar<input type="range" min="-180" max="180" value="-24" name="g"></label><label class="i-check"><input type="checkbox" name="v"> Mostrar os vizinhos de um íon</label></div></div>`;
  const cv = c.querySelector("canvas"), x = cv.getContext("2d"), g = c.querySelector("[name=g]"), vz = c.querySelector("[name=v]"); let k = "nacl", inc = .36;
  const COR = { a: ["#9fe0c6", "#12604b"], b: ["#ffc98a", "#a8540a"] };
  const borda = L => { const S = new Map(); L.forEach(p => { for (const i of [0, 1]) for (const j of [0, 1]) for (const l of [0, 1]) { const q = [p[0] + i, p[1] + j, p[2] + l]; if (q.every(v => v <= 1.001)) S.set(q.join(), q); } }); return [...S.values()]; };
  function d() {
    const m = M[k], a = g.value * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ci = Math.cos(inc), si = Math.sin(inc), E = 375, W = cv.width / 2, H = cv.height / 2 - (k === "caf2" && vz.checked ? 45 : 0);
    const pr = v => { const p = v.map(t => t - .5), X = p[0] * ca - p[1] * sa, Y = p[0] * sa + p[1] * ca, Z = p[2], f = 1 / (1 + (Y * ci - Z * si) * .16); return [W + X * E * f, H - (Z * ci + Y * si) * E * f, -(Y * ci - Z * si), f]; };
    const I = [], V = [0, 1];
    for (const i of V) for (const j of V) [[[0, i, j], [1, i, j]], [[i, 0, j], [i, 1, j]], [[i, j, 0], [i, j, 1]]].forEach(([p, q]) => { const A = pr(p), B = pr(q); I.push({ z: (A[2] + B[2]) / 2 - .4, f() { x.strokeStyle = "#8d97ad"; x.lineWidth = 3; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke(); } }); });
    const A = borda(m[1]), B = borda(m[2]), ce = m[6], vis = m[7] === "b" ? A : B, dist = p => Math.hypot(p[0] - ce[0], p[1] - ce[1], p[2] - ce[2]);
    let viz = vis.filter(p => Math.abs(dist(p) - m[5]) < .03);
    if (k === "caf2") { [[.25, .25, -.25], [.25, .75, -.25], [.75, .25, -.25], [.75, .75, -.25]].forEach(p => viz.push(p)); viz = viz.filter((p, i, l) => l.findIndex(q => q.join() === p.join()) === i); }
    const esf = (p, t, ap) => { const P = pr(p), r = (t === "a" ? 34 : 25) * P[3]; I.push({ z: P[2], f() { x.globalAlpha = ap; const G = x.createRadialGradient(P[0] - r * .35, P[1] - r * .4, r * .1, P[0], P[1], r); G.addColorStop(0, COR[t][0]); G.addColorStop(1, COR[t][1]); x.fillStyle = G; x.beginPath(); x.arc(P[0], P[1], r, 0, 7); x.fill(); x.globalAlpha = 1; } }); };
    const on = vz.checked, e1 = p => on && !viz.some(q => q.join() === p.join()) && dist(p) > .01;
    A.forEach(p => esf(p, "a", e1(p) ? .22 : 1)); B.forEach(p => esf(p, "b", e1(p) ? .22 : 1));
    if (on) { viz.forEach(p => { if (p[2] < 0) esf(p, "b", 1); const P = pr(ce), Q = pr(p); I.push({ z: (P[2] + Q[2]) / 2 - .02, f() { x.strokeStyle = "#c2243f"; x.lineWidth = 7; x.beginPath(); x.moveTo(P[0], P[1]); x.lineTo(Q[0], Q[1]); x.stroke(); } }); }); }
    x.clearRect(0, 0, cv.width, cv.height); I.sort((p, q) => p.z - q.z).forEach(i => i.f());
    c.querySelector(".i-res").innerHTML = `<b>${m[0]}: coordenação ${m[8].replace(". ", ".</b> ")}${on ? `<br>Em destaque: ${m[7] === "b" ? m[4] : m[3]} com <b>${viz.length} vizinhos</b>${k === "caf2" ? " (quatro deles na célula de baixo)" : ""}.` : ""}`;
    c.querySelector(".i-leg").innerHTML = [["a", m[3]], ["b", m[4]]].map(([t, n]) => `<span style="white-space:nowrap;margin-right:1rem"><span style="display:inline-block;width:.9em;height:.9em;border-radius:50%;background:${COR[t][1]};vertical-align:-.1em"></span> ${n}</span>`).join("");
    c.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === k));
  }
  c.addEventListener("click", ev => { const b = ev.target.closest("[data-m]"); if (b) { k = b.dataset.m; d(); } }); g.oninput = vz.onchange = d;
  let o = null; cv.onpointerdown = ev => { o = [ev.clientX, ev.clientY, +g.value, inc]; cv.setPointerCapture(ev.pointerId); };
  cv.onpointermove = ev => { if (!o) return; g.value = ((o[2] - (ev.clientX - o[0]) * .5 + 180) % 360 + 360) % 360 - 180; inc = Math.max(-1.4, Math.min(1.4, o[3] + (ev.clientY - o[1]) * .008)); d(); };
  cv.onpointerup = cv.onpointercancel = () => { o = null; }; d();
}

/* ---------- 2.3: grupo pontual passo a passo ---------- */
function grupo(el) {
  const c = caixa(el, "Ache o grupo pontual", "Escolha a molécula e siga as perguntas da árvore.");
  const M = {
    "Água": ["C₂ᵥ", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não.", "Eixo principal? <b>C₂</b>, que divide o ângulo H–O–H.", "Dois C₂ perpendiculares? Não.", "Plano σₕ? Não.", "Planos que contêm o eixo? <b>Sim, 2</b>: o da molécula e o perpendicular a ela."], "Polar, aquiral."],
    "Amônia": ["C₃ᵥ", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não.", "Eixo principal? <b>C₃</b>, pelo N.", "Três C₂ perpendiculares? Não.", "Plano σₕ? Não: o N está só de um lado.", "Planos que contêm o eixo? <b>Sim, 3</b>, um por ligação N–H."], "Polar, aquiral."],
    "BF₃": ["D₃ₕ", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não, só um.", "Eixo principal? <b>C₃</b>, perpendicular ao plano.", "Três C₂ perpendiculares? <b>Sim</b>, um por ligação B–F. É um grupo D.", "Plano σₕ? <b>Sim</b>, o plano da molécula."], "Apolar, aquiral."],
    "Metano": ["T<sub>d</sub>", ["Linear? Não.", "Vários eixos C₃ ou maiores? <b>Sim, 4 eixos C₃</b>.", "Centro de inversão? Não.", "Tetraédrico com planos de espelho."], "Apolar, aquiral."],
    "SF₆": ["O<sub>h</sub>", ["Linear? Não.", "Vários eixos C₃ ou maiores? <b>Sim: 4 C₃ e 3 C₄</b>.", "Centro de inversão? <b>Sim</b>.", "Tem C₄: octaédrico."], "Apolar, aquiral."],
    "CO₂": ["D<sub>∞h</sub>", ["Linear? <b>Sim</b>.", "Centro de inversão? <b>Sim</b>, no carbono."], "Apolar. IV e Raman se excluem."],
    "HCN": ["C<sub>∞v</sub>", ["Linear? <b>Sim</b>.", "Centro de inversão? Não."], "Polar."],
    "XeF₄": ["D₄ₕ", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não.", "Eixo principal? <b>C₄</b>, perpendicular ao plano.", "Quatro C₂ perpendiculares? <b>Sim</b>.", "Plano σₕ? <b>Sim</b>."], "Apolar: os pares livres ficam em cima e embaixo."],
    "H₂O₂": ["C₂", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não.", "Eixo principal? <b>C₂</b>.", "Dois C₂ perpendiculares? Não.", "Plano σₕ? Não.", "Planos que contêm o eixo? Não: a molécula é torcida."], "Polar e <b>quiral</b>, mas gira rápido demais para separar."],
    "HOCl": ["Cₛ", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não.", "Algum eixo de rotação? Não.", "Plano de espelho? <b>Sim, 1</b>: o da molécula."], "Polar, aquiral."],
    "CHFClBr": ["C₁", ["Linear? Não.", "Vários eixos C₃ ou maiores? Não.", "Algum eixo de rotação? Não.", "Plano de espelho? Não.", "Centro de inversão? Não. Só resta a identidade."], "Polar e <b>quiral</b>."]
  };
  c.innerHTML = `<div class="i-bts">${Object.keys(M).map(k => `<button class="bt mini" data-k="${k}">${k}</button>`).join("")}</div><div class="i-quadro" aria-live="polite"></div>`;
  function d(k) { const m = M[k]; c.querySelector(".i-quadro").innerHTML = `<p class="i-grande">${k}: ${m[0]}</p><ol style="margin:.4rem 0">${m[1].map(t => `<li>${t}</li>`).join("")}</ol><p class="i-res">${m[2]}</p>`; c.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k)); }
  c.addEventListener("click", ev => { const b = ev.target.closest("[data-k]"); if (b) d(b.dataset.k); }); d("Água");
}

/* ---------- 2.5: campo cristalino ---------- */
function campo(el) {
  const c = caixa(el, "Preencha os orbitais d", "Escolha o número de elétrons d, a geometria e a força do campo.");
  const EX = { o: ["", "[Ti(H₂O)₆]³⁺", "[V(H₂O)₆]³⁺", "[Cr(NH₃)₆]³⁺", "[Cr(H₂O)₆]²⁺", "[Mn(H₂O)₆]²⁺", "[Fe(H₂O)₆]²⁺", "[Co(H₂O)₆]²⁺", "[Ni(H₂O)₆]²⁺", "[Cu(H₂O)₆]²⁺", "[Zn(H₂O)₆]²⁺"], b: { 4: "[Cr(CN)₆]⁴⁻", 5: "[Fe(CN)₆]³⁻", 6: "[Co(NH₃)₆]³⁺", 7: "[Co(CN)₆]⁴⁻ (idealizado)" }, t: { 0: "", 5: "[FeCl₄]⁻", 6: "[FeCl₄]²⁻", 7: "[CoCl₄]²⁻", 8: "[NiCl₄]²⁻", 10: "[Zn(NH₃)₄]²⁺" } };
  c.innerHTML = `${faixa("n", "Elétrons d:", 1, 10, 1, 6)}<div class="i-bts" role="group" aria-label="Campo">${[["a", "Octaédrico, campo fraco"], ["b", "Octaédrico, campo forte"], ["t", "Tetraédrico"]].map(b => `<button class="bt mini" data-g="${b[0]}">${b[1]}</button>`).join("")}</div><div class="i-duas"><svg viewBox="0 0 320 250" class="i-svg" role="img" aria-label="Níveis de energia dos orbitais d"></svg><div class="i-quadro" aria-live="polite"></div></div>`;
  const r = c.querySelector("[name=n]"); let g = "b";
  function d() {
    const n = +r.value, tet = g === "t", lo = tet ? 2 : 3, hi = 5 - lo; let a = 0, b = 0;
    if (g === "b") { a = Math.min(n, 2 * lo); b = n - a; }
    else { const L = [lo, hi, lo, hi]; let q = n; [0, 1, 2, 3].forEach(i => { const e = Math.min(q, L[i]); i % 2 ? b += e : a += e; q -= e; }); }
    const oc = (k, e) => Array.from({ length: k }, (_, i) => e > i ? (e > k + i ? 2 : 1) : 0), O = [oc(lo, a), oc(hi, b)], u = O.flat().filter(v => v === 1).length;
    const ya = tet ? 168 : 190, yb = tet ? 92 : 60, ym = 130, nv = (L, y, k) => L.map((v, i) => { const X = 175 + (i - (L.length - 1) / 2) * 62; return `<path d="M${X - 24} ${y}h48" stroke="${k}" stroke-width="4"/>` + (v ? `<path d="M${X - (v > 1 ? 7 : 0)} ${y - 5}v-24m-4 7l4-7 4 7" fill="none" stroke="currentColor" stroke-width="2.2"/>` : "") + (v > 1 ? `<path d="M${X + 7} ${y - 29}v24m-4-7l4 7 4-7" fill="none" stroke="currentColor" stroke-width="2.2"/>` : ""); }).join("");
    c.querySelector("svg").innerHTML = `<path d="M62 ${ym}H300" stroke="currentColor" stroke-dasharray="3 5" opacity=".5"/>` + nv(O[0], ya, "var(--area)") + nv(O[1], yb, "var(--caneta)") + `<path d="M40 ${ya}V${yb}m-5 7l5-7 5 7M35 ${ya - 7}l5 7 5-7" fill="none" stroke="currentColor" stroke-width="1.8"/>` + T(18, ym + 5, tet ? "Δt" : "Δo", { w: 700, z: 15 }) + T(175, ya + 24, tet ? "e" : "t₂g", { c: "var(--area)", w: 700, z: 15 }) + T(175, yb + 24, tet ? "t₂" : "eg", { c: "var(--caneta)", w: 700, z: 15 });
    const ee = tet ? -.6 * a + .4 * b : -.4 * a + .6 * b, cfg = tet ? `e<sup>${a}</sup> t₂<sup>${b}</sup>` : `t₂g<sup>${a}</sup> eg<sup>${b}</sup>`, mesmo = !tet && (n < 4 || n > 7);
    const lab = tet ? "em geral lábil" : n === 3 || (g === "b" && n >= 4 && n <= 6) ? "<b>inerte</b>" : n === 8 ? "lábil, um pouco mais lento" : "lábil";
    const ex = tet ? EX.t[n] : g === "b" && !mesmo ? EX.b[n] : EX.o[n];
    c.querySelector("[data-o=n]").textContent = n;
    c.querySelector(".i-quadro").innerHTML = `<p class="i-grande">${cfg}</p><p class="i-res">${tet ? "Spin alto: Δt é pequeno." : mesmo ? "Campo forte e fraco dão a <b>mesma</b> configuração." : g === "b" ? "Spin baixo." : "Spin alto."}</p><dl><dt>Desemparelhados</dt><dd>${u}</dd><dt>Spin total, S</dt><dd>${u % 2 ? num(u / 2, 1) : u / 2}</dd><dt>Multiplicidade</dt><dd>${u + 1}</dd><dt>Momento magnético</dt><dd>${num(Math.sqrt(u * (u + 2)), 2)} MB</dd><dt>EECC</dt><dd>${Math.abs(ee) < .01 ? "0" : num(ee, 1).replace("-", "–") + (tet ? " Δt" : " Δo")}</dd><dt>Troca de ligantes</dt><dd style="font-weight:400">${lab}</dd>${ex ? `<dt>Exemplo</dt><dd>${ex}</dd>` : ""}</dl>`;
    c.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x.dataset.g === g));
  }
  r.oninput = d; c.addEventListener("click", ev => { const b = ev.target.closest("[data-g]"); if (b) { g = b.dataset.g; d(); } }); d();
}

/* ---------- 4.1: carga líquida de um aminoácido ---------- */
function cargaph(el) {
  const c = caixa(el, "Carga contra pH", "Escolha o aminoácido e arraste o pH. Os grupos perdem H⁺ na ordem dos pKa.");
  // [nome, pKa do α-COOH, pKa do α-NH3+, [pKa de R, ácido?, forma protonada, forma desprotonada]]
  const A = { gly: ["Glicina", 2.34, 9.60], ala: ["Alanina", 2.34, 9.69], asp: ["Aspartato", 1.88, 9.60, [3.65, 1, "CH₂–COOH", "CH₂–COO⁻"]], glu: ["Glutamato", 2.19, 9.67, [4.25, 1, "(CH₂)₂–COOH", "(CH₂)₂–COO⁻"]], his: ["Histidina", 1.82, 9.17, [6.00, 0, "CH₂–imidazólio⁺", "CH₂–imidazol"]], cys: ["Cisteína", 1.96, 10.28, [8.18, 1, "CH₂–SH", "CH₂–S⁻"]], tyr: ["Tirosina", 2.20, 9.11, [10.07, 1, "CH₂–C₆H₄–OH", "CH₂–C₆H₄–O⁻"]], lys: ["Lisina", 2.18, 8.95, [10.53, 0, "(CH₂)₄–NH₃⁺", "(CH₂)₄–NH₂"]], arg: ["Arginina", 2.17, 9.04, [12.48, 0, "(CH₂)₃–guanidínio⁺", "(CH₂)₃–guanidina"]] };
  c.innerHTML = `<div class="i-duas"><svg viewBox="0 0 420 270" class="i-svg" role="img" aria-label="Carga líquida contra pH"></svg><div>${escolha("a", "Aminoácido", Object.entries(A).map(([k, v]) => [k, v[0]]), "glu")}${faixa("p", "pH:", 0, 14, .1, 7)}<svg viewBox="0 0 300 150" class="i-svg" data-m role="img" aria-label="Forma predominante do aminoácido"></svg></div></div><p class="i-res" aria-live="polite"></p>`;
  const q = n => c.querySelector(`[name=${n}]`), dep = (p, k) => 1 / (1 + Math.pow(10, k - p));
  const carga = (a, p) => -dep(p, a[1]) + 1 - dep(p, a[2]) + (a[3] ? (a[3][1] ? 0 : 1) - dep(p, a[3][0]) : 0);
  function d() {
    const a = A[q("a").value], p = +q("p").value, z = carga(a, p), R = a[3], K = [a[1], a[2], ...(R ? [R[0]] : [])].sort((x, y) => x - y);
    const par = !R ? [K[0], K[1]] : R[1] ? [K[0], K[1]] : [K[1], K[2]], pI = (par[0] + par[1]) / 2;
    const e = eixos({ w: 420, h: 270, x: [0, 14], y: [-2.2, 2.2], tx: [0, 2, 4, 6, 8, 10, 12, 14], ty: [-2, -1, 0, 1, 2], fy: v => v > 0 ? "+" + v : String(v).replace("-", "–"), nx: "pH", ny: "Carga líquida" });
    c.querySelector("[data-o=p]").textContent = num(p, 1);
    c.querySelector("svg").innerHTML = `<rect x="${e.L}" y="${e.TP}" width="${e.X(pI) - e.L}" height="${e.Y(0) - e.TP}" fill="var(--caneta)" opacity=".1"/><rect x="${e.X(pI)}" y="${e.Y(0)}" width="${e.R - e.X(pI)}" height="${e.B - e.Y(0)}" fill="var(--errado)" opacity=".1"/>${e.m}<path d="M${e.L} ${e.Y(0)}H${e.R}" stroke="currentColor" stroke-dasharray="5 4"/>` + K.map(k => `<path d="M${e.X(k)} ${e.B}v-9" stroke="var(--area)" stroke-width="3"/>`).join("") + e.curva(x => carga(a, x), "var(--area)", 280) + `<path d="M${e.X(pI)} ${e.TP + 16}V${e.Y(0)}" stroke="currentColor" stroke-dasharray="2 3"/>${T(e.X(pI), e.TP + 11, "pI " + num(pI, 2), { w: 700, z: 13 })}<circle cx="${e.X(p)}" cy="${e.Y(z)}" r="7" fill="var(--caneta)"/>`;
    const co = dep(p, a[1]) > .5, nh = dep(p, a[2]) < .5, r = R && dep(p, R[0]) > .5, neg = "var(--errado)", pos = "var(--caneta)";
    c.querySelector("[data-m]").innerHTML = `<path d="M92 56H134M166 56H208M150 70V96" stroke="currentColor" stroke-width="2"/>${T(150, 61, "CH", { z: 16 })}${T(88, 61, nh ? "⁺H₃N" : "H₂N", { a: "end", z: 16, w: 700, c: nh ? pos : "currentColor" })}${T(212, 61, co ? "COO⁻" : "COOH", { a: "start", z: 16, w: 700, c: co ? neg : "currentColor" })}${T(150, 114, !R ? (q("a").value === "gly" ? "H" : "CH₃") : r ? R[3] : R[2], { z: 15, w: 700, c: !R ? "currentColor" : r ? (R[1] ? neg : "currentColor") : R[1] ? "currentColor" : pos })}`;
    const fz = Math.abs(z) < .05 ? "praticamente zero" : sinal(z, 1), perto = K.find(k => Math.abs(k - p) < .06);
    c.querySelector(".i-res").innerHTML = `<b>Carga líquida ${fz}.</b> ${Math.abs(z) < .05 ? "É a região do pI: não migra no campo elétrico." : z > 0 ? "Migra para o polo negativo (cátodo)." : "Migra para o polo positivo (ânodo)."}${perto ? ` Aqui pH = pK<sub>a</sub>: metade de cada forma, tampão máximo.` : ""}<br>pI = (${num(par[0], 2)} + ${num(par[1], 2)})/2 = <b>${num(pI, 2)}</b>, ${!R ? "a média dos dois pK<sub>a</sub>" : R[1] ? "a média dos dois pK<sub>a</sub> menores, porque R é ácido" : "a média dos dois pK<sub>a</sub> maiores, porque R é básico"}.`;
  }
  c.addEventListener("input", d); c.addEventListener("change", d); d();
}

/* ---------- 4.2: Michaelis-Menten e inibição ---------- */
function enzima(el) {
  const c = caixa(el, "O que cada inibidor faz com a curva", "Compare as duas formas do gráfico. A linha cinza é a enzima sem inibidor.");
  const I = { sem: ["Sem inibidor", 0, 0, "Mude K<sub>M</sub> e veja: quanto menor, mais cedo a curva sobe. V<sub>max</sub> não muda."], comp: ["Competitivo", 1, 0, "Disputa o sítio ativo. Muito substrato vence o inibidor, por isso V<sub>max</sub> não muda. As retas cruzam <b>no eixo y</b>."], inc: ["Incompetitivo", 0, 1, "Só se liga a ES. Diminui K<sub>M</sub> e V<sub>max</sub> na mesma proporção. As retas ficam <b>paralelas</b>."], nao: ["Não competitivo", 1, 1, "Liga-se igualmente a E e a ES. É como ter menos enzima: cai V<sub>max</sub>, K<sub>M</sub> fica igual. As retas cruzam <b>no eixo x</b>."], mis: ["Misto", 1, 1 / 3, "Liga-se a E e a ES com afinidades diferentes (aqui K<sub>i</sub>' = 3 K<sub>i</sub>). As retas cruzam <b>fora dos eixos</b>."] };
  c.innerHTML = `<div class="i-bts" role="group" aria-label="Tipo de inibidor">${Object.entries(I).map(([k, v]) => `<button class="bt mini" data-i="${k}">${v[0]}</button>`).join("")}</div><div class="i-duas" style="align-items:start"><svg viewBox="0 0 420 270" class="i-svg" data-g="1" role="img" aria-label="Velocidade contra concentração de substrato"></svg><svg viewBox="0 0 420 270" class="i-svg" data-g="2" role="img" aria-label="Gráfico de Lineweaver-Burk"></svg></div><div class="i-duas" style="align-items:start">${faixa("k", "K<sub>M</sub> (mmol/L):", 1, 5, .5, 2)}${faixa("x", "[I]/K<sub>i</sub>:", 0, 4, .5, 2)}</div><p class="i-res" aria-live="polite"></p>`;
  const q = n => c.querySelector(`[name=${n}]`); let t = "comp";
  function d() {
    const s = I[t], K = +q("k").value, x = +q("x").value, al = 1 + s[1] * x, a2 = 1 + s[2] * x, Ka = K * al / a2, Va = 100 / a2, cz = "var(--tinta2, #6b7488)";
    c.querySelector("[data-o=k]").textContent = num(K, 1); c.querySelector("[data-o=x]").textContent = t === "sem" ? "0 (sem inibidor)" : num(x, 1);
    c.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-pressed", b.dataset.i === t));
    const e = eixos({ w: 420, h: 270, x: [0, 30], y: [0, 110], tx: [0, 10, 20, 30], ty: [0, 50, 100], nx: "[S] (mmol/L)", ny: "v (% de Vmax)" }), ig = t === "sem" || x === 0;
    c.querySelector("[data-g='1']").innerHTML = e.m + `<path d="M${e.L} ${e.Y(Va)}H${e.R}" stroke="var(--area)" stroke-dasharray="5 4" opacity=".8"/>` + (ig ? "" : e.curva(S => 100 * S / (K + S), "#98a2b8")) + e.curva(S => Va * S / (Ka + S), "var(--area)") + (Ka <= 30 ? `<path d="M${e.X(Ka)} ${e.B}V${e.Y(Va / 2)}H${e.L}" fill="none" stroke="var(--caneta)" stroke-dasharray="3 3" stroke-width="2"/><circle cx="${e.X(Ka)}" cy="${e.Y(Va / 2)}" r="6" fill="var(--caneta)"/>${T(e.X(Ka) + 10, e.Y(Va / 2) + 18, "KM " + (ig ? "" : "aparente ") + "= " + num(Ka, 1), { a: "start", z: 13, w: 700, c: "var(--caneta)" })}` : "") + T(e.R - 4, e.Y(Va) - 6, "Vmax" + (ig ? "" : " aparente"), { a: "end", z: 12 });
    const g = eixos({ w: 420, h: 270, x: [-1.15, 1.15], y: [0, 6], tx: [-1, -.5, 0, .5, 1], fx: v => String(v).replace(".", ",").replace("-", "–"), ty: [], nx: "1/[S]", ny: "", l: 20 }), y = (k, v) => z => 100 * (1 + k * z) / v, reta = (k, v, cor) => { const f = y(k, v), z0 = -1 / k, z1 = Math.min(1.15, (6 * v / 100 - 1) / k); return `<path d="M${g.X(Math.max(-1.15, z0))} ${g.Y(Math.max(0, f(Math.max(-1.15, z0))))}L${g.X(z1)} ${g.Y(f(z1))}" stroke="${cor}" stroke-width="3" fill="none" stroke-linecap="round"/>`; };
    c.querySelector("[data-g='2']").innerHTML = g.m.replace(/M20 14V/, "M" + g.X(0) + " 14V").replace(new RegExp("H" + g.R), `M${g.L} ${g.B}H${g.R}`) + T(g.X(0) - 8, 26, "1/v", { a: "end", z: 13 }) + (ig ? "" : reta(K, 100, "#98a2b8")) + reta(Ka, Va, "var(--area)") + `<circle cx="${g.X(0)}" cy="${g.Y(100 / Va)}" r="5" fill="var(--caneta)"/>${T(g.X(0) + 10, g.Y(100 / Va) + 15, "1/Vmax", { a: "start", z: 13, w: 700, c: "var(--caneta)" }).replace("<text", HALO)}<circle cx="${g.X(-1 / Ka)}" cy="${g.B}" r="5" fill="var(--caneta)"/>${T(g.X(-1 / Ka) - 4, g.B - 10, "–1/KM", { a: "end", z: 13, w: 700, c: "var(--caneta)" }).replace("<text", HALO)}`;
    const se = (v, r) => Math.abs(v - r) < 1e-6 ? "igual" : v > r ? "aumenta" : "diminui";
    c.querySelector(".i-res").innerHTML = `<b>K<sub>M</sub> ${ig ? "" : "aparente "}= ${num(Ka, 1)} mmol/L${ig ? "" : ` (${se(Ka, K)})`}. V<sub>max</sub> ${ig ? "" : "aparente "}= ${num(Va, 0)}%${ig ? "" : ` (${se(Va, 100)})`}.</b><br>${s[3]}`;
  }
  c.addEventListener("input", d); c.addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if (b) { t = b.dataset.i; d(); } }); d();
}

/* ---------- 4.3: código genético ---------- */
function codon(el) {
  const c = caixa(el, "Leia um códon", "Troque uma base por vez: o quadro diz que tipo de mutação você fez.");
  const AA = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", B = "UCAG";
  const N = { F: "Phe, fenilalanina", L: "Leu, leucina", S: "Ser, serina", Y: "Tyr, tirosina", C: "Cys, cisteína", W: "Trp, triptofano", P: "Pro, prolina", H: "His, histidina", Q: "Gln, glutamina", R: "Arg, arginina", I: "Ile, isoleucina", M: "Met, metionina", T: "Thr, treonina", N: "Asn, asparagina", K: "Lys, lisina", V: "Val, valina", A: "Ala, alanina", D: "Asp, aspartato", E: "Glu, glutamato", G: "Gly, glicina", "*": "parada" };
  const le = s => AA[16 * B.indexOf(s[0]) + 4 * B.indexOf(s[1]) + B.indexOf(s[2])], CM = { A: "U", U: "A", G: "C", C: "G" }, CB = { A: "#2f8f4e", U: "#c9442a", T: "#c9442a", G: "#a8740a", C: "#2b63bd" };
  const todos = a => { const r = []; for (const i of B) for (const j of B) for (const k of B) if (le(i + j + k) === a) r.push(i + j + k); return r; };
  let s = "GAG", ant = null;
  c.innerHTML = `<div class="i-duas" style="align-items:start"><div>${["Primeira base (5')", "Segunda base", "Terceira base (3')"].map((t, i) => `<div class="i-bts" role="group" aria-label="${t}" style="align-items:center"><span style="min-width:9.5rem">${t}</span>${[...B].map(b => `<button class="bt mini" data-p="${i}" data-b="${b}">${b}</button>`).join("")}</div>`).join("")}<div class="i-bts"><button class="bt mini" data-s="AUG">Início</button><button class="bt mini" data-s="UAA">Parada</button><button class="bt mini" data-s="GUG" data-de="GAG">Anemia falciforme</button></div></div><svg viewBox="0 0 330 190" class="i-svg" role="img" aria-label="DNA molde, códon e anticódon"></svg></div><p class="i-res" aria-live="polite"></p>`;
  function d() {
    c.querySelectorAll("[data-p]").forEach(b => b.setAttribute("aria-pressed", s[b.dataset.p] === b.dataset.b));
    const co = [...s].map(b => CM[b]), dna = co.map(b => b === "U" ? "T" : b), a = le(s), irm = todos(a);
    const fita = (y, n, l, e5, e3) => T(4, y + 5, n, { a: "start", z: 14 }) + T(128, y + 5, e5, { z: 13 }) + T(316, y + 5, e3, { z: 13 }) + l.map((b, i) => `<rect x="${148 + i * 50}" y="${y - 20}" width="44" height="40" rx="6" fill="${CB[b]}"/>` + T(170 + i * 50, y + 7, b, { z: 21, w: 700, c: "#fff" })).join("");
    c.querySelector("svg").innerHTML = fita(30, "DNA molde", dna, "3'", "5'") + fita(94, "RNAm (códon)", [...s], "5'", "3'") + fita(158, "RNAt (anticódon)", co, "3'", "5'") + [0, 1, 2].map(i => `<path d="M${170 + i * 50} 52v20M${170 + i * 50} 116v20" stroke="currentColor" stroke-dasharray="3 3" opacity=".7"/>`).join("");
    let m = "";
    if (ant && ant !== s) { const x = le(ant), dif = [0, 1, 2].filter(i => ant[i] !== s[i]); if (dif.length === 1) m = `<br>De ${ant} para ${s}: ${x === a ? "mutação <b>silenciosa</b>, o aminoácido não muda." : a === "*" ? "mutação <b>sem sentido</b>: a proteína termina antes." : x === "*" ? "a parada virou aminoácido: a proteína fica mais longa." : `mutação de <b>sentido trocado</b>, ${N[x].slice(0, 3)} vira ${N[a].slice(0, 3)}.`}`; }
    c.querySelector(".i-res").innerHTML = `<b>${s} = ${N[a]}</b>${s === "AUG" ? " e também o <b>início</b> da tradução" : ""}. ${a === "*" ? "Nenhum RNAt lê: entra um fator de liberação. Por isso o anticódon do desenho não existe na célula." : ""} ${irm.length === 1 ? "É o único códon deste aminoácido." : `${a === "*" ? "Códons de parada" : "Códons do mesmo aminoácido"}: ${irm.join(", ")}.`}${m}`;
  }
  c.addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; if (b.dataset.b) { ant = s; s = s.slice(0, +b.dataset.p) + b.dataset.b + s.slice(+b.dataset.p + 1); } else if (b.dataset.s) { ant = b.dataset.de || null; s = b.dataset.s; } d(); }); d();
}

/* ---------- 4.5: ácidos graxos ---------- */
function graxo(el) {
  const c = caixa(el, "Forma da cadeia e ponto de fusão", "Compare dois ácidos graxos. Cada dupla cis, em destaque, dobra a cadeia.");
  const G = { l: ["Láurico, 12:0", 12, [], 44], m: ["Mirístico, 14:0", 14, [], 54], p: ["Palmítico, 16:0", 16, [], 63], po: ["Palmitoleico, 16:1 cis", 16, [9], 1], e: ["Esteárico, 18:0", 18, [], 70], el: ["Elaídico, 18:1 trans", 18, [9], 45, 1], o: ["Oleico, 18:1 cis", 18, [9], 13], li: ["Linoleico, 18:2 cis", 18, [9, 12], -5], ln: ["α-Linolênico, 18:3 cis", 18, [9, 12, 15], -11], ar: ["Araquidônico, 20:4 cis", 20, [5, 8, 11, 14], -49], ep: ["EPA, 20:5 cis", 20, [5, 8, 11, 14, 17], -54] };
  const op = Object.entries(G).map(([k, v]) => [k, v[0]]);
  c.innerHTML = `<form class="i-form">${escolha("a", "Ácido A", op, "e")}${escolha("b", "Ácido B", op, "o")}</form><div class="i-duas" style="align-items:start"><svg viewBox="0 0 440 230" class="i-svg" data-x="a" role="img" aria-label="Cadeia do ácido A"></svg><svg viewBox="0 0 440 230" class="i-svg" data-x="b" role="img" aria-label="Cadeia do ácido B"></svg></div><svg viewBox="0 0 560 88" class="i-svg" data-x="t" role="img" aria-label="Escala de ponto de fusão"></svg><p class="i-res" aria-live="polite"></p>`;
  const f = c.querySelector("form");
  function cadeia(g, cor) {
    const L = 21, P = [[0, 0]]; let a = -30, v = 1; // a: direção da ligação; v: sentido da próxima virada
    for (let i = 1; i < g[1]; i++) { // ligação Ci–C(i+1)
      const r = a * Math.PI / 180; P.push([P[i - 1][0] + L * Math.cos(r), P[i - 1][1] + L * Math.sin(r)]);
      // numa dupla cis as viradas em Ci e em C(i+1) têm o mesmo sentido
      if (g[2].includes(i) && !g[4]) v = -v; a += 60 * v; v = -v;
    }
    const a0 = Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]), X = P.map(p => p[0]), Y = P.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    const ox = 58 - x0 + Math.max(0, (382 - (x1 - x0)) / 2), oy = 24 + (176 - (y1 - y0)) / 2 - y0, Q = P.map(p => [p[0] + ox, p[1] + oy]);
    return `<path d="M${Q.map(p => p.map(n => n.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>` + g[2].map(i => { const p = Q[i - 1], r = Q[i], cx = (Q[Math.max(0, i - 2)][0] + Q[Math.min(Q.length - 1, i + 1)][0]) / 2, cy = (Q[Math.max(0, i - 2)][1] + Q[Math.min(Q.length - 1, i + 1)][1]) / 2, dx = r[0] - p[0], dy = r[1] - p[1], l = Math.hypot(dx, dy); let n = [-dy / l, dx / l]; if ((cx - (p[0] + r[0]) / 2) * n[0] + (cy - (p[1] + r[1]) / 2) * n[1] < 0) n = n.map(z => -z); return `<path d="M${p[0]} ${p[1]}L${r[0]} ${r[1]}M${p[0] + n[0] * 5.5 + dx * .12} ${p[1] + n[1] * 5.5 + dy * .12}L${r[0] + n[0] * 5.5 - dx * .12} ${r[1] + n[1] * 5.5 - dy * .12}" stroke="${g[4] ? "var(--caneta)" : "var(--errado)"}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`; }).join("") + T(Q[0][0] - 6, Q[0][1] + 6, "HOOC", { a: "end", z: 14, w: 700, c: cor }).replace("HOOC", "HO₂C");
  }
  function d() {
    const A = G[f.a.value], B = G[f.b.value], X = t => 30 + (t + 60) / 140 * 500, ca = "var(--area)", cb = "var(--caneta)", perto = Math.abs(A[3] - B[3]) < 14;
    c.querySelector("[data-x=a]").innerHTML = cadeia(A, ca) + T(220, 222, "A: " + A[0], { w: 700, c: ca, z: 15 }); c.querySelector("[data-x=b]").innerHTML = cadeia(B, cb) + T(220, 222, "B: " + B[0], { w: 700, c: cb, z: 15 });
    c.querySelector("[data-x=t]").innerHTML = `<path d="M30 46H530" stroke="currentColor" stroke-width="2"/><path d="M${X(25)} 30V60" stroke="var(--errado)" stroke-width="2" stroke-dasharray="4 3"/>${T(X(25), 78, "25 °C", { z: 12, c: "var(--errado)" })}` + [-60, -40, -20, 0, 40, 60, 80].map(t => `<path d="M${X(t)} 41v10" stroke="currentColor"/>` + T(X(t), 70, String(t).replace("-", "–"), { z: 12 })).join("") + [[A, "A", ca, A[3] < B[3] ? -11 : 11], [B, "B", cb, A[3] < B[3] ? 11 : -11]].map(([g, n, k, o]) => `<circle cx="${X(g[3])}" cy="46" r="8" fill="${k}"/>` + T(X(g[3]) + (perto && f.a.value !== f.b.value ? o : 0), 26, n, { w: 700, c: k, z: 16 })).join("");
    const cis = g => g[4] ? 0 : g[2].length, est = g => `${g[3] < 0 ? "–" : ""}${Math.abs(g[3])} °C (${g[3] > 25 ? "sólido" : "líquido"} a 25 °C)`, [h, l] = A[3] > B[3] ? [A, B] : [B, A], nh = A[3] > B[3] ? "A" : "B"; let t;
    if (f.a.value === f.b.value) t = "Escolha ácidos diferentes para comparar.";
    else { const dc = cis(l) - cis(h), dn = h[1] - l[1]; t = `<b>${nh} funde mais alto.</b> ` + (h[4] && !dc && !l[2].length || l[4] && !dc && !h[2].length ? "A dupla trans quase não dobra a cadeia, mas ainda atrapalha um pouco o empacotamento." : dc > 0 && dn < 0 ? `A cadeia dele é até mais curta, mas tem ${dc === 1 ? "uma dobra" : dc + " dobras"} a menos: aqui as duplas cis pesam mais que o tamanho.` : dc > 0 ? `O outro tem ${dc === 1 ? "uma dupla cis" : dc + " duplas cis"} a mais: cadeias dobradas encostam menos.` + (dn > 0 ? " A cadeia mais longa também ajuda." : "") : dn > 0 ? `A cadeia tem ${dn} carbonos a mais: mais contato, mais van der Waals.` : "A cadeia trans empacota melhor que a cis."); }
    c.querySelector(".i-res").innerHTML = `A: ${est(A)}. B: ${est(B)}.<br>${t}`;
  }
  f.onchange = d; f.onsubmit = e => e.preventDefault(); d();
}

return { orbitais, newman, cadeira, decide, anel, pka, gibbs, diatomicas, consecutivas, titula, kps, cromato, celula, grupo, campo, cargaph, enzima, codon, graxo };
})();
