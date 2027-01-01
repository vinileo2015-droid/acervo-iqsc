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

return { orbitais, newman, cadeira, decide, anel, pka, gibbs, diatomicas, consecutivas };
})();
