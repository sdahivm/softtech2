const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add("js");

/* ---------- Utilidades ---------- */
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const fill = (sel, label, arr) => $(sel).innerHTML = `<option value="">${label}</option>` + arr.map(v => `<option>${v}</option>`).join("");
const slotBox = (t, txt) => `<div class="slot"><span>＋</span><b>${t}</b><small>${txt}</small></div>`;
let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 7000);
}
function beep() {
  if (!$("#tSound")?.checked) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    const o = c.createOscillator(), g = c.createGain();
    o.connect(g); g.connect(c.destination); o.frequency.value = 660; g.gain.value = .08;
    o.start(); o.stop(c.currentTime + .25);
  } catch (e) {}
}

/* ---------- Tema y menú ---------- */
const root = document.documentElement;
const savedTheme = localStorage.getItem("st-theme");
root.dataset.theme = savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("#themeBtn").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("st-theme", root.dataset.theme);
};
$("#menuBtn").onclick = () => $("#links").classList.toggle("open");
$$("#links a").forEach(a => a.onclick = () => $("#links").classList.remove("open"));

/* ---------- MATRIZ GTC 45 ---------- */
const level = nr => nr >= 600 ? ["I", "No aceptable"] :
                    nr >= 150 ? ["II", "Corregir / control específico"] :
                    nr >= 40  ? ["III", "Mejorable"] : ["IV", "Aceptable"];
HAZARDS.forEach(h => { h.np = h.nd * h.ne; h.nr = h.np * h.nc; [h.lv, h.lvTxt] = level(h.nr); });
HAZARDS.sort((a, b) => b.nr - a.nr);

const uniq = k => [...new Set(HAZARDS.map(h => h[k]))].sort();
$("#fNivel").innerHTML = `<option value="">Todos los niveles</option>` +
  ["I", "II", "III", "IV"].map(l => `<option value="${l}">Nivel ${l}</option>`).join("");
fill("#fArea", "Todas las áreas", uniq("a"));
fill("#fClase", "Toda clasificación GTC 45", uniq("c"));

function renderMatrix() {
  const q = $("#fSearch").value.toLowerCase(), n = $("#fNivel").value, a = $("#fArea").value, c = $("#fClase").value;
  const rows = HAZARDS.filter(h =>
    (!n || h.lv === n) && (!a || h.a === a) && (!c || h.c === c) &&
    (!q || (h.p + h.ctrl).toLowerCase().includes(q)));
  $("#mCount").textContent = `${rows.length} de ${HAZARDS.length} peligros`;
  $("#mBody").innerHTML = rows.map((h, i) => `
    <tr>
      <td>${i + 1}</td><td><b>${h.p}</b></td><td>${h.c}</td><td>${h.a}</td>
      <td>${h.nd}</td><td>${h.ne}</td><td>${h.nc}</td><td><b>${h.nr}</b></td>
      <td><span class="badge lv-${h.lv}" title="${h.lvTxt}">Nivel ${h.lv}</span></td>
      <td>${h.ctrl}</td>
    </tr>`).join("") || `<tr><td colspan="10" class="muted">Sin resultados con esos filtros.</td></tr>`;
}
["#fSearch", "#fNivel", "#fArea", "#fClase"].forEach(s => $(s).addEventListener("input", renderMatrix));
$("#fReset").onclick = () => { ["#fSearch", "#fNivel", "#fArea", "#fClase"].forEach(s => $(s).value = ""); renderMatrix(); };
renderMatrix();

/* ---------- Estadísticas del hero ---------- */
$("#stats").innerHTML = [
  [HAZARDS.length, "Peligros identificados"],
  [HAZARDS.filter(h => h.lv === "I" || h.lv === "II").length, "Riesgos prioritarios (I y II)"],
  [GALLERY.length, "Casos antes / después"],
  [GLOSSARY.length, "Términos de glosario"]
].map(s => `<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");

/* ---------- Cargos ---------- */
$("#cargos").innerHTML = CARGOS.map(c => `
  <article class="cargo">
    <div class="c-ico">${c.i}</div><h3>${c.n}</h3><p>${c.f}</p>
    <div class="chips">${c.r.map(x => `<button class="chip" data-c="${x}" title="Ver en la matriz">${x}</button>`).join("")}</div>
  </article>`).join("");
$$(".chip").forEach(b => b.onclick = () => {
  $("#fClase").value = b.dataset.c; $("#fClase").dispatchEvent(new Event("input"));
  $("#matriz").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Responsable SST ---------- */
$("#sstResp").innerHTML = `
  <div class="sst-id">
    <div class="avatar">${SST_RESP.foto ? `<img src="${SST_RESP.foto}" alt="Responsable de SST" />` : "🛡️"}</div>
    <h3>${esc(SST_RESP.nombre || "Nombre pendiente")}</h3>
    <span class="role">Responsable de SST</span>
  </div>
  <div>
    <p><b>Función:</b> <span class="muted">${esc(SST_RESP.funcion)}</span></p>
    <div class="sst-blocks">
      ${SST_RESP.bloques.map(b => b.html
        ? `<div class="filled"><h4>${b.t}</h4>${b.html}</div>`
        : slotBox(b.t, b.ph)).join("")}
    </div>
  </div>`;

/* ---------- Gráficos de la matriz ---------- */
(function charts() {
  const cols = { I: "#dc2626", II: "#ea580c", III: "#f59e0b", IV: "#16a34a" };
  const cnt = { I: 0, II: 0, III: 0, IV: 0 }; HAZARDS.forEach(h => cnt[h.lv]++);
  let acc = 0; const total = HAZARDS.length;
  const stops = Object.keys(cnt).map(k => { const s = acc / total * 100; acc += cnt[k]; return `${cols[k]} ${s}% ${acc / total * 100}%`; });
  $("#donut").style.background = `conic-gradient(${stops.join(",")})`;
  $("#donut").dataset.total = total;
  $("#donutLeg").innerHTML = Object.keys(cnt).map(k =>
    `<li><button data-n="${k}"><i style="background:${cols[k]}"></i>Nivel ${k}: <b>${cnt[k]}</b></button></li>`).join("");
  $$("#donutLeg button").forEach(b => b.onclick = () => {
    $("#fNivel").value = b.dataset.n; $("#fNivel").dispatchEvent(new Event("input"));
  });
  const byC = {}; HAZARDS.forEach(h => byC[h.c] = (byC[h.c] || 0) + 1);
  const max = Math.max(...Object.values(byC));
  $("#bars").innerHTML = Object.entries(byC).sort((a, b) => b[1] - a[1]).map(([k, v]) =>
    `<div class="bar-row"><span>${k}</span><div class="track"><i style="width:${v / max * 100}%"></i></div><b>${v}</b></div>`).join("");
})();

/* ---------- PAUSAS ACTIVAS ---------- */
let routine = Object.keys(ROUTINES)[0], pTimer = null;
$("#rTabs").innerHTML = Object.keys(ROUTINES).map(k => `<button class="tab" data-k="${k}">${k}</button>`).join("");
function selectRoutine(k) {
  stopRoutine(); routine = k;
  $$("#rTabs .tab").forEach(t => t.classList.toggle("on", t.dataset.k === k));
  $("#pTitle").textContent = k;
  $("#pText").textContent = "Pulsa “Iniciar” para comenzar.";
  $("#pTime").textContent = "--"; $("#pBar").style.width = "0";
  $("#pList").innerHTML = ROUTINES[k].map((s, i) => `<li data-i="${i}">${s[0]} <span class="muted">(${s[1]} s)</span></li>`).join("");
}
$$("#rTabs .tab").forEach(t => t.onclick = () => selectRoutine(t.dataset.k));
function stopRoutine() { clearInterval(pTimer); pTimer = null; $(".ring").classList.remove("run"); }
function startRoutine() {
  stopRoutine();
  const steps = ROUTINES[routine], total = steps.reduce((a, s) => a + s[1], 0);
  let i = 0, left = steps[0][1], elapsed = 0;
  const paint = () => {
    $("#pText").textContent = steps[i][0]; $("#pTime").textContent = left;
    $$("#pList li").forEach((li, j) => { li.className = j < i ? "done" : j === i ? "on" : ""; });
    $("#pBar").style.width = (elapsed / total * 100) + "%";
  };
  $(".ring").classList.add("run"); paint();
  pTimer = setInterval(() => {
    left--; elapsed++;
    if (left < 0) {
      i++;
      if (i >= steps.length) {
        stopRoutine(); $("#pText").textContent = "¡Rutina completada! 🎉 Vuelve al trabajo con buena postura.";
        $("#pTime").textContent = "✔"; $("#pBar").style.width = "100%"; $$("#pList li").forEach(li => li.className = "done"); return;
      }
      left = steps[i][1]; beep();
    }
    paint();
  }, 1000);
}
$("#pStart").onclick = startRoutine;
$("#pStop").onclick = () => { stopRoutine(); $("#pText").textContent = "Rutina detenida."; };
selectRoutine(routine);

/* ---------- TEMPORIZADOR DE FATIGA ---------- */
let tInt = null, eyeLeft, brkLeft, eyeMax, brkMax;
function setTimes() {
  const d = $("#tDemo").checked;
  eyeMax = d ? 20 : 20 * 60; brkMax = d ? 50 : 50 * 60;
  eyeLeft = eyeMax; brkLeft = brkMax; paintTimers();
}
function paintTimers() {
  $("#eyeTime").textContent = fmt(eyeLeft); $("#brkTime").textContent = fmt(brkLeft);
  $("#eyeBar").style.width = ((eyeMax - eyeLeft) / eyeMax * 100) + "%";
  $("#brkBar").style.width = ((brkMax - brkLeft) / brkMax * 100) + "%";
}
function tick() {
  eyeLeft--; brkLeft--;
  if (eyeLeft <= 0) { beep(); toast("👁️ Regla 20-20-20: mira algo a 6 metros durante 20 segundos."); eyeLeft = eyeMax; }
  if (brkLeft <= 0) { beep(); toast("🤸 ¡Hora de tu pausa activa! Ve a la sección “Pausas activas”."); brkLeft = brkMax; }
  paintTimers();
}
$("#tStart").onclick = () => { if (tInt) return; tInt = setInterval(tick, 1000); toast("Jornada iniciada. Te avisaremos para tus descansos."); };
$("#tStop").onclick = () => { clearInterval(tInt); tInt = null; };
$("#tDemo").onchange = () => { clearInterval(tInt); tInt = null; setTimes(); };
setTimes();

/* ---------- GALERÍA ANTES / DESPUÉS ---------- */
const ph = (txt, col) => "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='${col}'/><text x='50%' y='50%' fill='white' font-family='Arial' font-size='34' text-anchor='middle'>${txt}</text></svg>`);
fill("#gClase", "Toda clasificación", [...new Set(GALLERY.map(g => g.c))].sort());
function renderGallery() {
  const c = $("#gClase").value, q = $("#gSearch").value.toLowerCase();
  const list = GALLERY.filter(g => (!c || g.c === c) && (!q || (g.t + g.antes + g.despues).toLowerCase().includes(q)));
  $("#gallery").innerHTML = list.map(g => `
    <article class="g-item" data-id="${g.id}">
      <img loading="lazy" src="${g.imgA}" alt="${esc(g.t)} (antes)" onerror="this.onerror=null;this.src='${ph("Foto " + g.id + " · Antes", "#64748b")}'" />
      <div class="g-body"><small>${g.c}</small><h4>${g.id}. ${g.t}</h4></div>
    </article>`).join("") || `<p class="muted">Sin resultados.</p>`;
  $$("#gallery .g-item").forEach(el => el.onclick = () => openModal(GALLERY.find(g => g.id === el.dataset.id)));
}
function openModal(g) {
  $("#mTitle").textContent = `${g.id}. ${g.t}`;
  $("#mDesc").innerHTML = `<b>Antes:</b> ${g.antes}<br><b>Después:</b> ${g.despues}`;
  const b = $("#imgBefore"), a = $("#imgAfter");
  b.src = g.imgA; a.src = g.imgD;
  b.onerror = () => { b.onerror = null; b.src = ph("ANTES · " + g.t, "#b91c1c"); };
  a.onerror = () => { a.onerror = null; a.src = ph("DESPUÉS · " + g.t, "#15803d"); };
  $("#baRange").value = 50; $("#ba").style.setProperty("--pos", "50%");
  $("#modal").showModal();
}
$("#baRange").oninput = e => $("#ba").style.setProperty("--pos", e.target.value + "%");
$("#mClose").onclick = () => $("#modal").close();
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.target.close(); });
["#gClase", "#gSearch"].forEach(s => $(s).addEventListener("input", renderGallery));
renderGallery();

/* ---------- Lightbox (planos y renders) ---------- */
function openLB(src, title, cap) {
  $("#lbImg").src = src; $("#lbTitle").textContent = title; $("#lbCap").textContent = cap || "";
  $("#lbZoom").value = 1; $("#lbImg").style.transform = "scale(1)"; $("#lightbox").showModal();
}
$("#lbZoom").oninput = e => $("#lbImg").style.transform = `scale(${e.target.value})`;
$("#lbClose").onclick = () => $("#lightbox").close();
$("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") e.target.close(); });

function dropzone(box, input, onFiles) {
  box.onclick = () => input.click();
  input.onchange = () => { onFiles([...input.files]); input.value = ""; };
  ["dragenter", "dragover"].forEach(ev => box.addEventListener(ev, e => { e.preventDefault(); box.classList.add("over"); }));
  ["dragleave", "drop"].forEach(ev => box.addEventListener(ev, e => { e.preventDefault(); box.classList.remove("over"); }));
  box.addEventListener("drop", e => onFiles([...e.dataTransfer.files]));
}

/* ---------- PLANOS ---------- */
let plCat = PLANO_CATS[0]; const plLocal = {};
$("#plTabs").innerHTML = PLANO_CATS.map(c => `<button class="tab" data-c="${c}">${c}</button>`).join("");
function renderPlanos() {
  $$("#plTabs .tab").forEach(t => t.classList.toggle("on", t.dataset.c === plCat));
  const items = [...PLANOS.filter(p => p.cat === plCat), ...(plLocal[plCat] || [])];
  $("#plGrid").innerHTML = items.length ? items.map((p, i) => p.pdf
    ? `<a class="g-item pdf" href="${p.src}" target="_blank" rel="noopener"><div><div class="big-i">📄</div><b>${esc(p.titulo)}</b><br><small class="muted">Abrir PDF</small></div></a>`
    : `<article class="g-item" data-i="${i}"><img src="${p.src}" alt="${esc(p.titulo)}" /><div class="g-body"><small>${plCat}</small><h4>${esc(p.titulo)}</h4></div></article>`).join("")
    : [1, 2].map(n => `<div class="ph-card"><div><div class="big-i">📐</div><b>Espacio para plano ${n}</b><small>${plCat}</small></div></div>`).join("");
  $$("#plGrid .g-item[data-i]").forEach(el => el.onclick = () => { const p = items[el.dataset.i]; openLB(p.src, p.titulo, p.nota); });
}
$$("#plTabs .tab").forEach(t => t.onclick = () => { plCat = t.dataset.c; renderPlanos(); });
dropzone($("#plDrop"), $("#plFile"), files => {
  (plLocal[plCat] ||= []);
  files.forEach(f => plLocal[plCat].push({ titulo: f.name, src: URL.createObjectURL(f), pdf: f.type === "application/pdf", nota: "Vista previa local" }));
  renderPlanos(); toast("Plano cargado como vista previa local.");
});
renderPlanos();

/* ---------- VIDEO DEL CASO ---------- */
function renderVideo(localSrc) {
  const box = $("#vBox"); let html;
  const yt = /^[\w-]{6,15}$/.test(VIDEO.youtube || "") ? VIDEO.youtube : "";
  if (localSrc) html = `<video controls src="${localSrc}"></video>`;
  else if (yt) html = `<iframe src="https://www.youtube.com/embed/${yt}" title="${esc(VIDEO.titulo)}" allowfullscreen loading="lazy"></iframe>`;
  else if (VIDEO.src) html = `<video controls preload="metadata" ${VIDEO.poster ? `poster="${VIDEO.poster}"` : ""} src="${VIDEO.src}"></video>`;
  else html = `<div class="ph"><div class="big-i">🎬</div><b>Espacio para el video del caso</b><p>Agrega el enlace o archivo en data.js</p></div>`;
  box.innerHTML = html;
  const v = box.querySelector("video");
  if (v && !localSrc) v.onerror = () => { box.innerHTML = `<div class="ph"><div class="big-i">⚠️</div><b>No se encontró el video</b><p>${esc(VIDEO.src)}</p></div>`; };
}
$("#vTitle").textContent = VIDEO.titulo;
$("#vDesc").textContent = VIDEO.descripcion || "Aquí irá la descripción breve del caso.";
const casoKeys = Object.keys(VIDEO.analisis);
$("#vTabs").innerHTML = casoKeys.map(k => `<button class="tab" data-k="${k}">${k}</button>`).join("");
function showCaso(k) {
  $$("#vTabs .tab").forEach(t => t.classList.toggle("on", t.dataset.k === k));
  $("#vPanel").innerHTML = VIDEO.analisis[k] ? `<div class="filled">${VIDEO.analisis[k]}</div>` : slotBox(k, "Espacio reservado para este contenido.");
}
$$("#vTabs .tab").forEach(t => t.onclick = () => showCaso(t.dataset.k));
showCaso(casoKeys[0]); renderVideo();
dropzone($("#vDrop"), $("#vFile"), files => { const f = files.find(x => x.type.startsWith("video/")); if (f) renderVideo(URL.createObjectURL(f)); });

/* ---------- RENDERS 3D ---------- */
const rLoaded = new Set();
function rUpdate() {
  const n = rLoaded.size; $("#rCount").textContent = `${n}/10`;
  $("#rBar").style.width = Math.min(100, n / 10 * 100) + "%";
}
RENDERS.forEach(r => {
  const card = document.createElement("article");
  card.innerHTML = `<div class="ph-card"><div><div class="big-i">🧊</div><b>Render ${r.id}</b><small>${r.t}</small></div></div>`;
  $("#renders").appendChild(card);
  const img = new Image(); img.alt = r.t;
  img.onload = () => {
    card.className = "g-item";
    card.innerHTML = `<span class="ok-tag">Render ${r.id}</span>`;
    card.appendChild(img);
    card.insertAdjacentHTML("beforeend", `<div class="g-body"><small>${r.t}</small><h4>${r.d}</h4></div>`);
    card.onclick = () => openLB(r.src, `Render ${r.id} · ${r.t}`, r.d);
    rLoaded.add(r.id); rUpdate();
  };
  img.src = r.src;
});
rUpdate();

/* ---------- Elementos obligatorios ---------- */
let elState = store.get("st-a8-el", {});
function renderElems() {
  $("#elems").innerHTML = ELEMS.map((e, i) => `
    <label class="el ${elState[i] ? "ok" : ""}"><input type="checkbox" data-i="${i}" ${elState[i] ? "checked" : ""}/>
    <span>${e[0]}<small>${e[1]}</small></span></label>`).join("");
  $$("#elems input").forEach(c => c.onchange = () => {
    elState[c.dataset.i] = c.checked; store.set("st-a8-el", elState);
    c.closest(".el").classList.toggle("ok", c.checked); elSum();
  });
  elSum();
}
function elSum() {
  const d = Object.values(elState).filter(Boolean).length;
  $("#elBar").style.width = (d / ELEMS.length * 100) + "%"; $("#elTxt").textContent = `${d} de ${ELEMS.length} elementos listos`;
}
renderElems();
$("#senales").innerHTML = SENALES.map(s => `<div class="senal"><i style="background:${s.col}"></i><div><b>${s.n}</b><small>${s.u}</small></div></div>`).join("");

/* ---------- Ficha técnica (se guarda sola) ---------- */
const ficha = store.get("st-a8-ficha", {});
$$("#ficha input").forEach(i => {
  if (ficha[i.dataset.f] != null) i.value = ficha[i.dataset.f];
  i.oninput = () => { ficha[i.dataset.f] = i.value; store.set("st-a8-ficha", ficha); };
});
let mej = store.get("st-a8-mej", [["", "", "", ""], ["", "", "", ""], ["", "", "", ""]]);
function renderMej() {
  $("#mejBody").innerHTML = mej.map((r, i) => `<tr>${r.map((c, j) => `<td contenteditable data-i="${i}" data-j="${j}">${esc(c)}</td>`).join("")}<td><button class="del" data-i="${i}" title="Eliminar">✕</button></td></tr>`).join("");
  $$("#mejBody td[contenteditable]").forEach(td => td.oninput = () => { mej[td.dataset.i][td.dataset.j] = td.textContent; store.set("st-a8-mej", mej); });
  $$("#mejBody .del").forEach(b => b.onclick = () => { mej.splice(b.dataset.i, 1); store.set("st-a8-mej", mej); renderMej(); });
}
$("#mejAdd").onclick = () => { mej.push(["", "", "", ""]); store.set("st-a8-mej", mej); renderMej(); };
renderMej();

/* ---------- GLOSARIO ---------- */
function renderGlossary() {
  const q = $("#gloSearch").value.trim().toLowerCase();
  const hi = t => q ? t.replace(new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>") : t;
  const list = GLOSSARY.map((g, i) => ({ n: i + 1, t: g[0], d: g[1] }))
    .filter(g => !q || (g.t + " " + g.d).toLowerCase().includes(q));
  $("#gloCount").textContent = `${list.length} de ${GLOSSARY.length} términos`;
  $("#glossary").innerHTML = list.map(g =>
    `<div class="term"><h4><span>${g.n}.</span>${hi(esc(g.t))}</h4><p>${hi(esc(g.d))}</p></div>`).join("")
    || `<p class="muted">No se encontraron términos.</p>`;
}
$("#gloSearch").addEventListener("input", renderGlossary);
renderGlossary();

/* ---------- PUESTO IDEAL ---------- */
$("#ideal").innerHTML = IDEAL.map(c => `
  <div class="card ideal-card"><div class="ico">${c.i}</div><h3>${c.t}</h3>
  <ul>${c.l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");

/* ---------- NORMATIVA ---------- */
function renderNormas() {
  const q = $("#nSearch").value.trim().toLowerCase();
  const l = NORMAS.filter(n => !q || Object.values(n).join(" ").toLowerCase().includes(q));
  $("#nCount").textContent = `${l.length} de ${NORMAS.length} normas`;
  $("#normas").innerHTML = l.map(n => `
    <details class="norma"><summary>${n.n}<small>${n.t}</small></summary>
    <div class="nb"><p>${n.r}</p><div class="app"><b>En SoftTech:</b> ${n.a}</div></div></details>`).join("") || `<p class="muted">Sin resultados.</p>`;
}
$("#nSearch").addEventListener("input", renderNormas);
renderNormas();

/* ---------- LISTA QA ---------- */
const QA_KEY = "st-qa-v1";
let qaState = store.get(QA_KEY, {});
function renderQA() {
  $("#qaList").innerHTML = QA.map((g, gi) => `
    <div class="qa-group"><h3>${g.g}</h3>
    ${g.i.map((t, ii) => { const k = gi + "-" + ii; return `
      <label class="qa-item ${qaState[k] ? "ok" : ""}">
        <input type="checkbox" data-k="${k}" ${qaState[k] ? "checked" : ""}/> <span>${t}</span>
      </label>`; }).join("")}
    </div>`).join("");
  $$("#qaList input").forEach(i => i.onchange = () => {
    qaState[i.dataset.k] = i.checked; store.set(QA_KEY, qaState);
    i.closest(".qa-item").classList.toggle("ok", i.checked); qaSummary();
  });
  qaSummary();
}
function qaSummary() {
  const total = QA.reduce((a, g) => a + g.i.length, 0), done = Object.values(qaState).filter(Boolean).length;
  const p = Math.round(done / total * 100);
  $("#qaPct").textContent = p + "%"; $("#qaBar").style.width = p + "%";
  $("#qaState").textContent = `${done}/${total} · ` + (p === 100 ? "Cumple ✅" : p >= 70 ? "Aceptable, hay mejoras pendientes" : p > 0 ? "Requiere acciones correctivas" : "Sin iniciar");
}
$("#qaReset").onclick = () => { if (confirm("¿Reiniciar la lista de chequeo?")) { qaState = {}; localStorage.removeItem(QA_KEY); renderQA(); } };
$("#qaPrint").onclick = () => window.print();
renderQA();

/* ---------- Experiencia: progreso, scroll-spy, volver arriba, animaciones ---------- */
const toTop = $("#toTop");
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#prog").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  toTop.classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
toTop.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("#links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

/* Animaciones de entrada (con salvaguarda: si algo falla, todo se muestra igual) */
const rv = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); }
}), { threshold: .05 });
$$(".sec h2, .sec .sub, .card, .stat, .term, .cargo, details.norma, #gallery .g-item").forEach(el => { el.classList.add("reveal"); rv.observe(el); });
setTimeout(() => $$(".reveal").forEach(el => el.classList.add("in")), 2500);
