// Pulls the Mass readings (full verse text) from imankatolik.or.id into public/bacaan/YYYY-MM.json.
// Each passage also gets English text (World English Bible, British edition: public domain, "the LORD") from bible-api.com.
// Fetches this month and next; months already on disk in the current format are skipped. Usage: bun fetch-readings.ts [--force]
const SITE = "https://www.imankatolik.or.id";
const OUT = `${import.meta.dir}/public/bacaan`;
const force = process.argv.includes("--force");
const dec = new TextDecoder("windows-1252");

async function get(url: string) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return dec.decode(await r.arrayBuffer());
    } catch (e) {
      if (i === 2) throw e;
      await Bun.sleep(2000 * (i + 1));
    }
  }
}

const text = (h: string) => h.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "")
  .replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'")
  .replace(/[ \t]+/g, " ").trim();

async function verses(q: string) {
  const h = await get(`${SITE}/alkitabq.php?q=${q}`);
  return [...h.matchAll(/<b>([^<]+)<\/b><\/td><td[^>]*>([\s\S]*?)<\/td>/g)]
    // Lookups use English numbering; psalm text then carries the TB verse as "(34-2) …" (verse 1 also holds the title,
    // which is dropped). The TB number is shown, since it matches the printed reference.
    .map(([, ref, t]): Verse => {
      const body = text(t), tb = body.match(/\((\d+)-(\d+)\)\s*([\s\S]*)$/);
      return tb ? [tb[2], tb[3]] : [text(ref).split(":").pop()!, body];
    });
}

const GOSPEL = /^(Mat|Mrk|Luk|Yoh)\./;
const FORMAT = 3;
type Verse = [string, string];
type Passage = { kind: string; ref: string; verses: Verse[]; en?: Verse[] };

// imankatolik book codes (Indonesian TB) → bible-api names.
const BOOKS: Record<string, string> = {
  Kej: "genesis", Kel: "exodus", Im: "leviticus", Bil: "numbers", Ul: "deuteronomy", Yos: "joshua", Hak: "judges", Rut: "ruth",
  "1Sam": "1 samuel", "2Sam": "2 samuel", "1Raj": "1 kings", "2Raj": "2 kings", "1Taw": "1 chronicles", "2Taw": "2 chronicles",
  Ezr: "ezra", Neh: "nehemiah", Tob: "tobit", Ydt: "judith", Est: "esther", "1Mak": "1 maccabees", "2Mak": "2 maccabees",
  Ayb: "job", Mzm: "psalms", Ams: "proverbs", Pkh: "ecclesiastes", Kid: "song of solomon", Keb: "wisdom", Sir: "sirach",
  Yes: "isaiah", Yer: "jeremiah", Rat: "lamentations", Bar: "baruch", Yeh: "ezekiel", Dan: "daniel", Hos: "hosea", Yl: "joel",
  Am: "amos", Ob: "obadiah", Yun: "jonah", Mi: "micah", Nah: "nahum", Hab: "habakkuk", Zef: "zephaniah", Hag: "haggai",
  Za: "zechariah", Mal: "malachi", Mat: "matthew", Mrk: "mark", Luk: "luke", Yoh: "john", Kis: "acts", Rm: "romans",
  "1Kor": "1 corinthians", "2Kor": "2 corinthians", Gal: "galatians", Ef: "ephesians", Flp: "philippians", Kol: "colossians",
  "1Tes": "1 thessalonians", "2Tes": "2 thessalonians", "1Tim": "1 timothy", "2Tim": "2 timothy", Tit: "titus", Flm: "philemon",
  Ibr: "hebrews", Yak: "james", "1Ptr": "1 peter", "2Ptr": "2 peter", "1Yoh": "1 john", "2Yoh": "2 john", "3Yoh": "3 john",
  Yud: "jude", Why: "revelation",
};
// Lectionary psalm refs count the superscription as verse 1 (or 1–2); English Bibles don't, and neither do
// imankatolik's verse lookups (asking Mzm 34:2 returns TB 34:3). So both lookups get the shifted numbers.
const PSALM_SHIFT2 = new Set([51, 52, 54, 60]);
const PSALM_SHIFT1 = new Set([3, 4, 5, 6, 7, 8, 9, 12, 13, 18, 19, 20, 21, 22, 30, 31, 34, 36, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 53, 55, 56, 57,
  58, 59, 61, 62, 63, 64, 65, 67, 68, 69, 70, 75, 76, 77, 80, 81, 83, 84, 85, 88, 89, 92, 102, 108, 140, 142]);

const psalmShift = (ch: number) => (PSALM_SHIFT2.has(ch) ? 2 : PSALM_SHIFT1.has(ch) ? 1 : 0);
const shiftPsalms = (q: string) => q.replace(/Mzm(\d+):(\d+)(?:-(\d+))?/g, (_, ch, a, b) => {
  const s = psalmShift(+ch), from = Math.max(1, a - s);
  return `Mzm${ch}:${from}${b ? `-${b - s}` : ""}`;
});

let lastApi = 0;
const chapters = new Map<string, { verse: number; text: string }[]>();
async function english(q: string): Promise<Verse[] | undefined> {
  const out: Verse[] = [];
  for (const seg of q.split(";").filter(Boolean)) {
    const m = seg.match(/^(\d?[A-Za-z]+)(\d+):(\d+)(?:-(\d+))?$/);
    const book = m && BOOKS[m[1]];
    if (!m || !book) return console.warn(`no English mapping for ${seg}`), undefined;
    const ch = +m[2], from = +m[3], to = m[4] ? +m[4] : from;
    const id = `${book} ${ch}`;
    if (!chapters.has(id)) {
      // bible-api allows 15 requests per 30 s.
      await Bun.sleep(Math.max(0, lastApi + 2100 - Date.now()));
      lastApi = Date.now();
      const r = await fetch(`https://bible-api.com/${encodeURIComponent(id)}?translation=webbe`);
      if (!r.ok) return console.warn(`bible-api ${r.status} for ${seg}`), undefined;
      const chapter: { verses?: { verse: number; text: string }[] } = await r.json();
      chapters.set(id, chapter.verses ?? []);
    }
    const vs = chapters.get(id)!.filter((v) => v.verse >= from && v.verse <= to);
    if (!vs.length) return console.warn(`no English verses for ${seg}`), undefined;
    for (const v of vs) out.push([String(v.verse), v.text.replace(/\s+/g, " ").trim()]);
  }
  return out;
}
type Group = { label: string; passages: Passage[] };

async function month(y: number, m: number) {
  const file = `${OUT}/${y}-${String(m).padStart(2, "0")}.json`;
  const old = Bun.file(file);
  if (!force && (await old.exists()) && (await old.json()).v === FORMAT) return console.log(`skip ${file}`);
  const h = await get(`${SITE}/kalender.php?b=${m}&t=${y}`);
  const cells = h.split('class="k_tgl"').slice(1);
  const days = [];
  for (const c of cells) {
    const d = +text(c.slice(c.indexOf(">") + 1, c.indexOf("</div>")));
    const title = text(c.match(/class="k_perayaan">([\s\S]*?)<\/div>/)?.[1] ?? "").replace(/\n+/g, " · ");
    const color = text(c.match(/class="k_pakaian"[^>]*>([\s\S]*?)<\/td>/)?.[1] ?? "").replace(/^Warna Liturgi\s*/, "");
    const cell = c.match(/class="k_alkitab"[^>]*>([\s\S]*?)<\/td>/)?.[1] ?? "";
    const groups: Group[] = [];
    // Lines (<br>) and "Label:" text split separate Masses (Christmas night/dawn/day); BcO = Office of Readings, skipped.
    for (const line of cell.split(/<br\s*\/?>/i)) {
      if (/^\s*BcO/.test(text(line))) continue;
      let group: Group | null = null, end = 0;
      for (const l of line.matchAll(/<a href="\/alkitabq\.php\?q=([^"]+)"[^>]*>([^<]+)<\/a>/g)) {
        const between = text(line.slice(end, l.index));
        end = l.index! + l[0].length;
        if (!group || between.includes(":")) groups.push(group = { label: between.replace(/^[.;,\s]*(BcE\s*)?|[:;,.\s]+$/g, ""), passages: [] });
        // "(panjang) atau X (singkat)": X is the short form of the same reading; keep the long one.
        if (/\batau\b/.test(between)) continue;
        const ref = text(l[2]), ps = group.passages;
        const kind = /\bMT\b/.test(between) || ref.startsWith("Mzm") ? "Mazmur Tanggapan"
          : GOSPEL.test(ref) ? "Injil" : ps.some((p) => p.kind === "Bacaan I") ? "Bacaan II" : "Bacaan I";
        const q = shiftPsalms(l[1]);
        ps.push({ kind, ref, verses: await verses(q), en: await english(q) });
      }
    }
    if (d) days.push({ d, title, color, groups });
  }
  if (!days.length) throw new Error(`no days parsed for ${y}-${m}`);
  await Bun.write(file, JSON.stringify({ v: FORMAT, y, m, days }));
  console.log(`wrote ${file} (${days.length} days)`);
}

const now = new Date();
await month(now.getFullYear(), now.getMonth() + 1);
const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
await month(next.getFullYear(), next.getMonth() + 1);
