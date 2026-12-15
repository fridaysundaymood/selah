import { ROUTINES, PRAYERS, EN } from "./prayers.js";

const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const now = new Date();
const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const paras = (t) => t.split("\n\n").map((p) => `<p>${fmt(p)}</p>`).join("");
const check = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>`;
const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

const UI = {
  id: {
    tabs: { pagi: "Pagi", malam: "Malam", novena: "Novena" }, greet: { pagi: "Selamat pagi", malam: "Selamat malam" },
    locale: "id-ID", page: "hal.", amen: "Amin", today: "hari ini", count: (d, n) => d ? `${d} dari ${n} doa selesai` : `${n} doa`,
    fin: (r) => [`Selesai untuk ${r} ini.`, r === "pagi" ? "Tuhan menyertai harimu." : "Selamat beristirahat dalam damai-Nya."],
    hint: "Tandai tiap doa dengan Amin untuk lanjut ke doa berikutnya.", tr: "",
    readings: "Bacaan hari ini", src: (c) => `Sumber: imankatolik.or.id · warna liturgi ${c}`,
    kinds: { "Bacaan I": "Bacaan I", "Bacaan II": "Bacaan II", "Mazmur Tanggapan": "Mazmur Tanggapan", Injil: "Injil" },
    settings: "Pengaturan", lang: "Bahasa", length: "Rutinitas", full: "Lengkap", short: "Singkat", size: "Ukuran teks",
    novDay: (n) => `Hari ke-${n} dari 9`, novStart: "Sembilan hari berturut-turut", novDone: "Sembilan hari selesai",
    novAmen: "Amin, hari ini selesai", novFin: ["Novena selesai.", "Bunda Maria menyertaimu."], novRestart: "Mulai novena baru",
    novConfirm: "Mulai novena baru dari hari pertama?", mercyAlt: "Lukisan cat air Yesus Kerahiman Ilahi",
  },
  en: {
    tabs: { pagi: "Morning", malam: "Evening", novena: "Novena" }, greet: { pagi: "Good morning", malam: "Good evening" },
    locale: "en-GB", page: "p.", amen: "Amen", today: "today", count: (d, n) => d ? `${d} of ${n} prayers done` : `${n} prayers`,
    fin: (r) => [`Done for this ${r === "pagi" ? "morning" : "evening"}.`, r === "pagi" ? "The Lord be with you today." : "Rest in His peace."],
    hint: "Tap Amen after each prayer to move on to the next.", tr: "Translated from the prayer book",
    readings: "Today's readings", src: (c) => `Indonesian lectionary (imankatolik.or.id) · World English Bible · liturgical colour: ${c}`,
    kinds: { "Bacaan I": "First Reading", "Bacaan II": "Second Reading", "Mazmur Tanggapan": "Responsorial Psalm", Injil: "Gospel" },
    settings: "Settings", lang: "Language", length: "Routine", full: "Full", short: "Short", size: "Text size",
    novDay: (n) => `Day ${n} of 9`, novStart: "Nine days in a row", novDone: "All nine days done",
    novAmen: "Amen, today is done", novFin: ["Novena complete.", "Mother Mary be with you."], novRestart: "Start a new novena",
    novConfirm: "Start a new novena from day one?", mercyAlt: "Watercolour of Jesus, the Divine Mercy",
  },
};
const COLORS = { Ungu: "violet", Putih: "white", Merah: "red", Hijau: "green", "Merah Muda": "rose", Hitam: "black" };

// Settings: language defaults to the phone's; English starts on the short routine.
let lang = localStorage.getItem("selah:lang") || (navigator.language.startsWith("id") ? "id" : "en");
let length = localStorage.getItem("selah:length") || (lang === "en" ? "short" : "full");
let size = +localStorage.getItem("selah:size") || 0;
const T = () => UI[lang];

// Routine done-state lives per day, so it resets every morning on its own.
const key = (r) => `selah:${today}:${r}`;
const loadDone = (r) => new Set(JSON.parse(localStorage.getItem(key(r)) || "[]"));
for (const k of Object.keys(localStorage)) if (k.startsWith("selah:2") && !k.startsWith(`selah:${today}:`)) localStorage.removeItem(k);
// Novena: the dates it was prayed; survives across days until restarted.
const loadNovena = () => JSON.parse(localStorage.getItem("selah:novena") || "[]");

const prayer = (id) => (lang === "en" && EN[id] ? { ...PRAYERS[id], ...EN[id] } : PRAYERS[id]);
const items = (r) => (length === "short" ? ROUTINES[r].short : ROUTINES[r].items);

function body(p) {
  if (p.days) {
    const d = now.getDay();
    return `<p class="note">${esc(p.note)}</p><ol class="days">${p.days.map(([line, day], i) =>
      `<li${i === d ? ' class="today" aria-current="date"' : ""}><span>${esc(line)}</span><em>${day}${i === d ? ` · ${T().today}` : ""}</em></li>`).join("")}</ol>`;
  }
  let h = p.note ? `<p class="note">${esc(p.note)}</p>` : "";
  h += p.sections ? p.sections.map(([t, x]) => `<h3>${esc(t)}</h3>${paras(x)}`).join("") : paras(p.text);
  if (p.after) h += `<p class="after">${esc(p.after)}</p>`;
  return h;
}

const article = (id, next, label = T().amen) => {
  const p = prayer(id);
  const meta = p.page ? `${T().page} ${p.page}` : p.source ?? "";
  return `<article class="prayer" id="${id}" data-id="${id}">
    <header><h2>${esc(p.title)}</h2>${meta ? `<span class="page">${meta}</span>` : ""}</header>
    ${p.tr ? `<p class="tr">${T().tr}</p>` : ""}
    <div class="text">${body(p)}</div>
    <button class="amin" data-id="${id}" data-next="${next}">${check}<span>${label}</span></button>
  </article>`;
};

async function readings() {
  const box = $("#bacaan");
  const ym = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  // Warm the offline cache with next month too, so the 1st works offline.
  fetch(`bacaan/${ym(new Date(now.getFullYear(), now.getMonth() + 1, 1))}.json`).catch(() => {});
  try {
    const r = await fetch(`bacaan/${ym(now)}.json`);
    if (!r.ok) throw 0;
    const day = (await r.json()).days.find((x) => x.d === now.getDate());
    if (!day?.groups.length) throw 0;
    const t = T(), color = lang === "en" ? COLORS[day.color] ?? day.color : day.color.toLowerCase();
    const refs = day.groups[0].passages.map((p) => p.ref).join(" · ");
    box.innerHTML = `<details><summary><span class="b-t">${t.readings}</span><span class="b-s">${esc(day.title)}</span><span class="b-r">${esc(refs)}</span></summary>
      ${day.groups.map((g) => `${g.label ? `<h3 class="mass">${esc(g.label)}</h3>` : ""}${g.passages.map((p) => `<section class="passage">
        <h4>${t.kinds[p.kind]}<span>${esc(p.ref)}</span></h4>
        <p>${(lang === "en" && p.en ? p.en : p.verses).map(([n, v]) => `<sup>${esc(n)}</sup>${esc(v)}`).join(" ")}</p></section>`).join("")}`).join("")}
      <p class="src">${esc(t.src(color))}</p></details>`;
    box.hidden = false;
  } catch { box.hidden = true; }
}

function chrome() {
  const t = T();
  root.lang = lang;
  root.style.setProperty("--step", size);
  for (const b of document.querySelectorAll(".switch button")) b.textContent = t.tabs[b.dataset.r];
  $("#menu-title").textContent = t.settings;
  $("#l-lang").textContent = t.lang;
  $("#l-length").textContent = t.length;
  $("#l-size").textContent = t.size;
  $('[data-length="full"]').textContent = t.full;
  $('[data-length="short"]').textContent = t.short;
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
  for (const b of document.querySelectorAll("[data-length]")) b.setAttribute("aria-pressed", b.dataset.length === length);
}

function render(r) {
  const t = T();
  chrome();
  root.dataset.time = r === "malam" ? "malam" : "pagi";
  root.dataset.mode = r;
  $('meta[name="theme-color"]').content = r === "malam" ? "#111830" : "#f4ecdc";
  for (const b of document.querySelectorAll(".switch button")) b.setAttribute("aria-selected", b.dataset.r === r);
  $("#date").textContent = now.toLocaleDateString(t.locale, { weekday: "long", day: "numeric", month: "long" });

  if (r === "novena") {
    $("#greet").textContent = "Novena";
    $("#bacaan").hidden = true;
    $("#prayers").innerHTML = article("novena", "end", t.novAmen);
    return syncNovena();
  }
  const list = items(r);
  $("#greet").textContent = t.greet[r];
  readings();
  $("#toc").innerHTML = list.map((id) =>
    `<li data-id="${id}"><a href="#${id}"><span>${esc(prayer(id).title)}</span>${check}</a></li>`).join("");
  $("#prayers").innerHTML = list.map((id, i) => article(id, list[i + 1] ?? "end")).join("");
  sync(r, loadDone(r));
}

function sync(r, done) {
  const t = T(), list = items(r);
  const n = list.length, d = list.filter((id) => done.has(id)).length;
  for (const el of document.querySelectorAll("[data-id]")) el.classList.toggle("done", done.has(el.dataset.id));
  for (const b of document.querySelectorAll(".amin")) b.setAttribute("aria-pressed", done.has(b.dataset.id));
  $("#count").textContent = t.count(d, n);
  root.style.setProperty("--progress", d / n);
  const [fin, bless] = t.fin(r);
  $("#end").innerHTML = `<img class="mercy" src="kerahiman.webp" alt="${t.mercyAlt}" width="600" height="915" loading="lazy">` +
    (d === n ? `<p class="fin">${fin}</p><p>${bless}</p>` : `<p>${t.hint}</p>`);
}

function syncNovena() {
  const t = T(), days = loadNovena(), doneToday = days.includes(today), n = days.length;
  const finished = n >= 9;
  $("#count").textContent = finished ? t.novDone : n ? t.novDay(doneToday ? n : n + 1) : t.novStart;
  root.style.setProperty("--progress", Math.min(n, 9) / 9);
  $("#toc").innerHTML = `<li class="nine" aria-label="${n}/9">${Array.from({ length: 9 }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</li>`;
  const b = $(".amin");
  b.setAttribute("aria-pressed", doneToday);
  b.disabled = finished && !doneToday;
  $("#end").innerHTML = `${finished ? `<p class="fin">${t.novFin[0]}</p><p>${t.novFin[1]}</p>` : ""}${n ? `<button class="restart">${t.novRestart}</button>` : ""}`;
}

let routine = root.dataset.time;
render(routine);

document.addEventListener("click", (e) => {
  const sw = e.target.closest(".switch button");
  if (sw && sw.dataset.r !== routine) { routine = sw.dataset.r; render(routine); scrollTo({ top: 0 }); return; }
  const sz = e.target.closest("[data-s]");
  if (sz) { size = Math.max(-2, Math.min(4, size + +sz.dataset.s)); localStorage.setItem("selah:size", size); chrome(); return; }
  const lg = e.target.closest("[data-lang]");
  if (lg && lg.dataset.lang !== lang) {
    lang = lg.dataset.lang; localStorage.setItem("selah:lang", lang);
    if (!localStorage.getItem("selah:length")) length = lang === "en" ? "short" : "full";
    render(routine); return;
  }
  const ln = e.target.closest("[data-length]");
  if (ln) { length = ln.dataset.length; localStorage.setItem("selah:length", length); render(routine); return; }
  if (e.target.closest(".restart")) {
    if (confirm(T().novConfirm)) { localStorage.removeItem("selah:novena"); syncNovena(); scrollTo({ top: 0, behavior: smooth() }); }
    return;
  }
  const a = e.target.closest(".amin");
  if (!a) return;
  if (routine === "novena") {
    const days = loadNovena(), i = days.indexOf(today);
    i < 0 ? days.push(today) : days.splice(i, 1);
    localStorage.setItem("selah:novena", JSON.stringify(days));
    syncNovena();
    if (i < 0) scrollTo({ top: 0, behavior: smooth() });
    return;
  }
  const done = loadDone(routine), id = a.dataset.id;
  const marking = !done.has(id);
  marking ? done.add(id) : done.delete(id);
  localStorage.setItem(key(routine), JSON.stringify([...done]));
  sync(routine, done);
  if (marking) document.getElementById(a.dataset.next)?.scrollIntoView({ behavior: smooth() });
});

// Close the settings menu on outside tap.
document.addEventListener("pointerdown", (e) => { const m = $(".menu"); if (m.open && !m.contains(e.target)) m.open = false; });

// A routine left open past midnight should start fresh.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && new Date().toDateString() !== now.toDateString()) location.reload();
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
