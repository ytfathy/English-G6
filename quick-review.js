// Quick Review: one hand-made style cheat sheet picture per grammar lesson, reading skill and story vocabulary list.
// Sheets are drawn from the lesson data, so a new lesson gets its sheet by itself. Short texts and stickers are listed in cheats.js.
const QuickReview = (() => {
  const GROUPS = {
    grammar: { name: "Grammar", dark: "#163f99", main: "#1d5bd6" },
    vocab: { name: "Reading Vocabulary", dark: "#41175f", main: "#6b2d93" },
    readskills: { name: "Reading Skills", dark: "#6e1b3e", main: "#b0305f" }
  };
  const INK = "#141936", MUT = "#575c78", GOLD = "#ffc928";
  const PAPER = ["#fff1ad", "#cfe8ff", "#ffd8d0", "#cdf3df", "#e6dafb", "#ffe0ba"];
  const slug = w => w.toLowerCase().replace(/[^a-z]+/g, "-");

  /* lesson data -> sheet content */
  function skillSheet(g, group) {
    const c = window.CHEATS[g.id], L = g.learn;
    // No short text written for this lesson yet: use the headings and rules from its Learn tab.
    const auto = () => L.rules ? L.rules.map(r => ({ h: r[0], p: r[1] })) :
      (s => (s.filter(x => !/^(review|connect to writing)\b/i.test(x.t)).length ? s.filter(x => !/^(review|connect to writing)\b/i.test(x.t)) : s).map(x => ({ h: x.t, p: (x.rules || []).slice(0, 2).join(" ") })))(L.slides || []);
    return { key: "g-" + g.id, group, code: g.code, title: g.title, big: c ? c.big : L.intro, tip: c?.tip, tipArt: c?.sticker || "trophy",
      cards: c ? c.cards.map(([art, h, p, tags]) => ({ art, h, p, tags })) : auto(), open: `g-${g.id}-learn`, practice: `g-${g.id}-practice` };
  }
  const skills = (GR, sec) => GR.filter(g => g.sec === sec && g.learn).map(g => skillSheet(g, sec));
  const sheets = ({ LS, GR }) => [
    ...skills(GR, "grammar"),
    ...LS.filter(l => l.vocab?.length).map(l => ({ key: "v-" + l.id, group: "vocab", code: l.vocab.length + " words", title: l.title, big: "Look, read, remember!",
      words: l.vocab.map(v => ({ art: window.WORD_STICKERS.includes(slug(v.w)) ? "w-" + slug(v.w) : null, ic: v.ic, h: v.w, p: v.simple || v.d })), open: `${l.id}-vocab`, practice: `${l.id}-practice` })),
    ...skills(GR, "readskills")
  ];

  /* drawing: a scrapbook page with cut paper, tape and stickers */
  const H = size => `800 ${size}px "Baloo 2", sans-serif`;
  const HAND = size => `400 ${size}px "Patrick Hand", "Nunito Sans", sans-serif`;
  const load = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };
  const files = new Map();
  const file = src => { if (!files.has(src)) files.set(src, load(src).catch(() => { files.delete(src); return null; })); return files.get(src); };

  async function paint(sheet, W, icons) {
    const c = document.createElement("canvas"), x = c.getContext("2d");
    const g = GROUPS[sheet.group], narrow = W < 900, M = narrow ? 34 : 56, GAP = narrow ? 26 : 34, full = W - 2 * M;
    await Promise.all([H(40), HAND(40)].map(f => document.fonts.load(f)));
    const items = sheet.words || sheet.cards, logo = await file("logo-320.png"), star = await file("stickers/star.webp"), pencil = await file("stickers/pencil.webp");
    const tipArt = sheet.tip && await file(`stickers/${sheet.tipArt}.webp`);
    const pics = await Promise.all(items.map(i => i.art ? file(`stickers/${i.art}.webp`) :
      i.ic && load("data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 56 56"><rect width="56" height="56" rx="14" fill="${g.dark}"/><g transform="translate(9 9) scale(.68)">${icons[i.ic] || icons.spark}</g></svg>`))));
    let on = false; // false = measure only, true = draw

    const wrap = (str, font, w) => {
      x.font = font; const lines = []; let line = "";
      for (const word of String(str).split(" ")) { const t = line ? line + " " + word : word; if (line && x.measureText(t).width > w) { lines.push(line); line = word; } else line = t; }
      return [...lines, line];
    };
    function text(str, tx, ty, w, size, { font = HAND(size), color = INK, align = "left", lh = 1.14 } = {}) {
      const lines = wrap(str, font, w);
      if (on) { x.font = font; x.fillStyle = color; x.textAlign = align; x.textBaseline = "alphabetic"; lines.forEach((l, i) => x.fillText(l, align === "center" ? tx + w / 2 : tx, ty + size * .86 + i * size * lh)); }
      return lines.length * size * lh;
    }
    const turn = (cx, cy, deg, fn) => { if (!on) return; x.save(); x.translate(cx, cy); x.rotate(deg * Math.PI / 180); x.translate(-cx, -cy); fn(); x.restore(); };
    const paper = (px, py, w, h, fill, r = 10) => { x.save(); x.shadowColor = "rgba(40,30,10,.28)"; x.shadowBlur = 14; x.shadowOffsetY = 7; x.fillStyle = fill; x.beginPath(); x.roundRect(px, py, w, h, r); x.fill(); x.restore(); };
    const tape = (cx, cy, deg, w = 120) => turn(cx, cy, deg, () => { x.fillStyle = "rgba(255,255,255,.62)"; x.fillRect(cx - w / 2, cy - 17, w, 34); x.fillStyle = g.main + "44"; for (let i = 0; i < w; i += 20) x.fillRect(cx - w / 2 + i, cy - 17, 9, 34); });
    const sticker = (img, bx, by, w, h, deg = 0) => { if (!img || !on) return; const k = Math.min(w / img.width, h / img.height), iw = img.width * k, ih = img.height * k; turn(bx + w / 2, by + h / 2, deg, () => { x.save(); x.shadowColor = "rgba(20,25,54,.3)"; x.shadowBlur = 8; x.shadowOffsetY = 4; x.drawImage(img, bx + (w - iw) / 2, by + (h - ih) / 2, iw, ih); x.restore(); }); };
    const badge = (n, cx, cy) => { if (!on) return; x.fillStyle = g.main; x.beginPath(); x.arc(cx, cy, 33, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 5; x.stroke(); x.font = H(40); x.fillStyle = "#fff"; x.textAlign = "center"; x.fillText(n, cx, cy + 14); };
    function tags(list, tx, ty, w, size) {
      const font = HAND(size), th = size + 14; x.font = font; let cx = 0, cy = 0;
      list.forEach(t => { x.font = font; const tw = x.measureText(t).width + 28; if (cx && cx + tw > w) { cx = 0; cy += th + 10; }
        if (on) { x.fillStyle = "#fff"; x.strokeStyle = g.main; x.lineWidth = 3; x.beginPath(); x.roundRect(tx + cx, ty + cy, tw, th, th / 2); x.fill(); x.stroke(); x.fillStyle = g.dark; x.textAlign = "left"; x.fillText(t, tx + cx + 14, ty + cy + size); } cx += tw + 10; });
      return cy + th;
    }

    // Rule card: sticker on one side, the rule on the other. Sides swap down the page.
    function rule(o, i, bx, by, w, H0) {
      const art = pics[i], aw = art ? (w > 900 ? 270 : w > 540 ? 190 : 165) : 0, flip = w > 540 && i % 2 === 1, P = 30;
      const tx = bx + P + (flip ? 0 : aw + (aw ? 26 : 34)), tw = w - P * 2 - aw - (aw ? 26 : 34), ps = w > 900 ? 50 : 37;
      let hs = w > 900 ? 62 : 42; x.font = H(hs);
      hs = Math.min(hs, ...o.h.split(" ").map(t => hs * tw / x.measureText(t).width)); // long words shrink to stay inside the card
      const body = y0 => { let y = y0; y += text(o.h, tx, y, tw, hs, { font: H(hs), color: g.dark, lh: 1.02 }) + 8; y += text(o.p, tx, y, tw, ps); if (o.tags) y += 14 + tags(o.tags, tx, y + 14, tw, w > 900 ? 40 : 32); return y - y0; };
      const was = on; on = false; const bh = body(0), h = H0 || Math.max(bh, art ? aw * .86 : 60) + P * 2; on = was;
      turn(bx + w / 2, by + h / 2, i % 2 ? .7 : -.7, () => {
        paper(bx, by, w, h, PAPER[i % PAPER.length]);
        sticker(art, flip ? bx + w - P - aw : bx + P, by + 22, aw, h - 44, i % 2 ? 3 : -3);
        body(by + (h - bh) / 2);
        tape(bx + w / 2, by + 1, i % 2 ? 3 : -3); badge(i + 1, bx + (flip ? w - 14 : 14), by + 16);
      });
      return h;
    }
    function word(o, i, bx, by, w, H0) {
      const P = 20, art = narrow ? 150 : 165, tw = w - P * 2; let ws = narrow ? 42 : 46; x.font = H(ws);
      ws = Math.min(ws, ws * tw / x.measureText(o.h).width);
      const body = y0 => { let y = y0; y += text(o.h, bx + P, y, tw + 2, ws, { font: H(ws), color: g.dark, align: "center", lh: 1.05 }) + 4; y += text(o.p, bx + P, y, tw, narrow ? 32 : 33, { align: "center" }); return y - y0; };
      const was = on; on = false; const h = H0 || body(0) + art + P * 2 + 12; on = was;
      turn(bx + w / 2, by + h / 2, [-.9, .7, -.5, 1][i % 4], () => { paper(bx, by, w, h, PAPER[i % PAPER.length]); sticker(pics[i], bx + P, by + P + 6, tw, art, i % 2 ? 3 : -3); body(by + P + art + 14); tape(bx + w / 2, by + 1, i % 2 ? 4 : -4, 90); });
      return h;
    }
    const grid = (list, draw, y, cols) => {
      const cw = (full - GAP * (cols - 1)) / cols;
      for (let i = 0; i < list.length; i += cols) {
        const row = list.slice(i, i + cols), short = row.length < cols, off = short && cols > 1 && draw === word ? (full - row.length * cw - (row.length - 1) * GAP) / 2 : 0, w = short && draw === rule ? full : cw;
        const was = on; on = false; const h = Math.max(...row.map((o, k) => draw(o, i + k, 0, 0, w))); on = was;
        if (on) row.forEach((o, k) => draw(o, i + k, M + off + k * (cw + GAP), y, w, h));
        y += h + GAP;
      }
      return y;
    };

    function page() {
      const lg = narrow ? 104 : 150, bw = full - lg - 24, ts = narrow ? 50 : 72;
      const was = on; on = false; const th = text(sheet.title, 0, 0, bw - 60, ts, { font: H(ts), lh: .98 }), bigS = narrow ? 38 : 46, gh = text(sheet.big, 0, 0, full - 130, bigS); on = was;
      const bh = th + (narrow ? 82 : 92), top = 44;
      turn(M + bw / 2, top + bh / 2, -1, () => {
        paper(M, top, bw, bh, g.dark, 6);
        text(`${g.name}  ·  ${sheet.code}`, M + 30, top + 20, bw - 60, narrow ? 28 : 34, { color: GOLD });
        text(sheet.title, M + 30, top + (narrow ? 58 : 66), bw - 60, ts, { font: H(ts), color: "#fff", lh: .98 });
        tape(M + 34, top + 4, -38, 96); tape(M + bw - 34, top + 4, 38, 96);
      });
      if (on && logo) turn(W - M - lg / 2, top + lg / 2, 5, () => { x.save(); x.shadowColor = "rgba(20,25,54,.3)"; x.shadowBlur = 10; x.fillStyle = "#fff"; x.beginPath(); x.arc(W - M - lg / 2, top + lg / 2, lg / 2 + 4, 0, 7); x.fill(); x.restore(); x.drawImage(logo, W - M - lg + 6, top + 6, lg - 12, lg - 12); });
      let y = top + bh + 24;
      turn(W / 2, y + 40, .5, () => { // ribbon
        const h = gh + 36, a = M + 18, z = W - M - 18; x.fillStyle = "#d99b00"; x.beginPath(); x.moveTo(a - 18, y + 14); x.lineTo(a + 34, y + 14); x.lineTo(a + 34, y + h + 14); x.lineTo(a - 18, y + h + 14); x.lineTo(a + 2, y + h / 2 + 14); x.fill(); x.beginPath(); x.moveTo(z + 18, y + 14); x.lineTo(z - 34, y + 14); x.lineTo(z - 34, y + h + 14); x.lineTo(z + 18, y + h + 14); x.lineTo(z - 2, y + h / 2 + 14); x.fill();
        paper(a + 14, y, z - a - 28, h, GOLD, 4); text(sheet.big, M + 65, y + 17, full - 130, bigS, { align: "center" });
      });
      y += gh + 36 + GAP + 20;
      y = sheet.words ? grid(items, word, y, narrow ? 2 : items.length > 9 ? 4 : 3) : grid(items, rule, y, !narrow && items.length > 4 ? 2 : 1);
      if (sheet.tip) {
        const s = narrow ? 42 : 50, aw = narrow ? 130 : 160, tw = full - aw - 80;
        const w0 = on; on = false; const h = Math.max(text(sheet.tip, 0, 0, tw, s), aw * .7) + 52; on = w0;
        turn(W / 2, y + h / 2, -.5, () => { paper(M, y, full, h, "#fff"); x.setLineDash([16, 12]); x.strokeStyle = g.main; x.lineWidth = 5; x.beginPath(); x.roundRect(M + 10, y + 10, full - 20, h - 20, 8); x.stroke(); x.setLineDash([]); sticker(tipArt, M + 26, y + 16, aw, h - 32, -5);
          const w1 = on; on = false; const t = text(sheet.tip, 0, 0, tw, s); on = w1; text(sheet.tip, M + aw + 48, y + (h - t) / 2, tw, s, { color: g.dark }); });
        y += h + GAP;
      }
      sticker(pencil, M - 6, y - 6, 120, 46, -8); sticker(star, W - M - 60, y - 14, 56, 56, 12);
      text("English Mastery · International Education Egypt", M, y + 2, full, narrow ? 24 : 27, { color: MUT, align: "center" });
      return y + 56;
    }

    const h = Math.ceil(page()), S = 1.5;
    c.width = W * S; c.height = h * S; x.scale(S, S);
    x.fillStyle = "#fbf5e2"; x.fillRect(0, 0, W, h);
    x.strokeStyle = "#e9e0c6"; x.lineWidth = 1.5; x.beginPath(); for (let i = 40; i < W; i += 40) { x.moveTo(i, 0); x.lineTo(i, h); } for (let i = 40; i < h; i += 40) { x.moveTo(0, i); x.lineTo(W, i); } x.stroke();
    on = true; page();
    const blob = await new Promise(r => c.toBlob(r, "image/png"));
    if (!blob) throw new Error("no image");
    return URL.createObjectURL(blob);
  }

  // Phones get a one-column picture so the words stay readable.
  const cache = new Map();
  const picture = (sheet, icons) => {
    const W = innerWidth < 700 ? 720 : 1240, k = sheet.key + W;
    if (!cache.has(k)) cache.set(k, paint(sheet, W, icons).catch(e => { cache.delete(k); throw e; }));
    return cache.get(k);
  };

  /* pages */
  const alt = s => `Cheat sheet: ${s.title}. ${s.words ? "" : s.big + " "}${(s.words || s.cards).map(c => `${c.h}: ${c.p}${c.tags ? " (" + c.tags.join(", ") + ")" : ""}`).join(" ")} ${s.tip || ""}`;
  function route(h, data, esc) {
    if (h !== "quick" && !h.startsWith("quick-")) return null;
    const all = sheets(data), i = all.findIndex(s => "quick-" + s.key === h), s = all[i];
    if (!s) return `<section class="band plum"><div class="wrap"><a class="qrback" href="#home">← Home</a><h1>Quick Review</h1><p class="lead" style="margin-bottom:0">One cheat sheet picture for every lesson. Open one to read it or save it as a photo.</p></div></section>
      <section class="band"><div class="wrap">${Object.entries(GROUPS).map(([k, g]) => { const list = all.filter(q => q.group === k); return list.length ? `<div class="sec"><h2>${g.name} <span class="pill">${list.length}</span></h2><div class="qrgrid">${list.map(q => `<a class="qrcard" href="#quick-${q.key}"><span class="qrthumb" data-qr="${q.key}" data-thumb></span><small style="color:light-dark(${g.main},#c9d2ff)">${esc(q.code)}</small><b>${esc(q.title)}</b></a>`).join("")}</div></div>` : ""; }).join("")}</div></section>`;
    const link = (q, t) => q ? `<a class="btn ghost sm" href="#quick-${q.key}">${t}</a>` : "";
    return `<section class="band"><div class="wrap qrone"><a class="qrback" href="#quick">← Quick Review</a><h1>${esc(s.title)}</h1>
      <div class="row"><a class="btn gold" id="qrsave" download="${esc(s.title.replace(/[^\w -]+/g, "").trim())} cheat sheet.png" hidden>Save photo</a><a class="btn" href="#${s.practice}">Practise</a><a class="btn ghost" href="#${s.open}">Open lesson</a></div>
      <div class="qrfull" data-qr="${s.key}"><p>Drawing your cheat sheet…</p></div>
      <div class="row" style="justify-content:space-between">${link(all[i - 1], "← Previous")}${link(all[i + 1], "Next →")}</div></div></section>`;
  }
  function after(data, icons) {
    const all = sheets(data);
    const show = async el => {
      const s = all.find(q => q.key === el.dataset.qr), thumb = "thumb" in el.dataset;
      try {
        const url = await picture(s, icons);
        const img = new Image(); img.src = url; img.alt = thumb ? "" : alt(s);
        el.replaceChildren(img);
        if (!thumb) { const a = document.getElementById("qrsave"); if (a && el.isConnected) { a.href = url; a.hidden = false; } }
      } catch (e) { console.error(e); el.textContent = "This picture could not be drawn. Open the lesson instead."; }
    };
    let queue = Promise.resolve(); // one at a time, so pictures appear as they finish
    const line = el => queue = queue.then(() => el.isConnected && show(el));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); line(e.target); } }), { rootMargin: "300px" });
    document.querySelectorAll("[data-qr]").forEach(el => io.observe(el));
  }
  return { sheets, route, after };
})();
