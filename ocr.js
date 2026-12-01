/* Paycheck X-Ray: turn OCR words from a stub photo into a stub, using the previous stub as a template.
   Pure functions; runs in the browser and in Node for testing. */
(function (root) {
  "use strict";
  const SECS = ["earnings", "taxable", "memo", "pretax", "posttax", "taxes"];
  const r2 = n => Math.round(n * 100) / 100;
  const addDays = (iso, n) => { const [y, m, d] = iso.split("-").map(Number); const t = new Date(y, m - 1, d + n); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); };
  const toISO = s => { const [m, d, y] = s.split("/").map(Number); return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };

  /* A money-looking token and the values it might stand for ("$" is often read as 5, S or 8). */
  function moneyToken(w) {
    const raw = String(w.text || "").trim();
    const t = raw.replace(/[^\d$S§,.()\-]/g, "");
    if (!/\d[.,]\d{2}\)?$/.test(t)) return null;
    const hasDollar = /^\(?\$/.test(t);
    const neg = /^\(|^-/.test(t);
    let body = t.replace(/^[(\-$S§]+/, "").replace(/\)$/, "");
    if (!/^\d/.test(body)) return null;
    const norm = s => parseFloat(s.replace(/[.,](?=\d{2}$)/, "D").replace(/[.,]/g, "").replace("D", "."));
    const cands = [norm(body)];
    if (!hasDollar && /^[58]/.test(body) && body.replace(/[^\d]/g, "").length >= 4) cands.push(norm(body.slice(1)));
    if (!hasDollar && /^[S§]/.test(t)) {/* already stripped */}
    if (cands.some(v => !isFinite(v))) return null;
    const b = w.bbox || w.b;
    return { raw, hasDollar, cands: cands.map(v => neg ? -v : v), x1: b.x1, x0: b.x0, y: (b.y0 + b.y1) / 2, h: b.y1 - b.y0 };
  }

  /* Two right-aligned amount columns: this check (left) and year to date (right). */
  function findColumns(toks) {
    const xs = toks.filter(t => t.hasDollar).map(t => t.x1).sort((a, b) => a - b);
    if (xs.length < 4) return null;
    let c1 = xs[0], c2 = xs[xs.length - 1];
    for (let it = 0; it < 20; it++) {
      const a = [], b = [];
      for (const x of xs) (Math.abs(x - c1) <= Math.abs(x - c2) ? a : b).push(x);
      if (!a.length || !b.length) break;
      const med = arr => arr[Math.floor(arr.length / 2)];
      c1 = med(a); c2 = med(b);
    }
    return c1 < c2 ? [c1, c2] : [c2, c1];
  }

  /* Template sequence for a column, in the stub's top-to-bottom order. */
  function templateSeq(tpl, col, curTpl) {
    const seq = [];
    const cT = curTpl || tpl;
    const curOf = (sec, label) => { const i = cT.items.find(x => x.sec === sec && x.label === label); return i ? (i.cur || 0) : 0; };
    const totCurOf = sec => { const t = cT.totals && cT.totals[sec]; return t && t.cur != null ? t.cur : cT.items.filter(x => x.sec === sec).reduce((a, i) => a + (i.cur || 0), 0); };
    for (const sec of SECS) {
      const items = tpl.items.filter(i => i.sec === sec);
      const tot = tpl.totals && tpl.totals[sec];
      if (!items.length && !tot) continue;
      const totCur = totCurOf(sec);
      const totYtd = tot && tot.ytd != null ? tot.ytd : items.reduce((a, i) => a + (i.ytd || 0), 0);
      seq.push({ key: "T:" + sec, sec, total: true, prevCur: totCur || 0, prevYtd: totYtd || 0 });
      for (const i of items) seq.push({ key: sec + ":" + i.label, sec, label: i.label, prevCur: curOf(sec, i.label), prevYtd: i.ytd != null ? i.ytd : 0 });
    }
    const n0 = tpl.net || { cur: 0, ytd: 0 }, n = { cur: (cT.net || n0).cur, ytd: n0.ytd };
    if (col === "cur") { seq.push({ key: "NET", sec: "net", prevCur: n.cur || 0, prevYtd: n.ytd || 0 }); seq.push({ key: "NET2", sec: "net", prevCur: n.cur || 0, prevYtd: n.ytd || 0 }); }
    else seq.push({ key: "NET", sec: "net", prevCur: n.cur || 0, prevYtd: n.ytd || 0 });
    return seq;
  }

  /* Align observed tokens (top to bottom) to the template sequence. */
  function align(obs, seq, col, curSeen) {
    const exp = t => col === "cur" ? t.prevCur : t.prevYtd + (curSeen && curSeen.has(t.key) ? curSeen.get(t.key) : t.prevCur);
    const cost = (o, t) => {
      let best = { c: 4, v: o.cands[0] };
      for (const v of o.cands) {
        const e = exp(t); let c;
        if (Math.abs(v - e) < 0.015) c = 0;
        else if (col === "ytd" && Math.abs(v - t.prevYtd - t.prevCur) < 0.015) c = 0.1;
        else if (col === "ytd" && v >= t.prevYtd - 0.015 && v - t.prevYtd <= Math.max(t.prevCur * 4, 600) + 0.015) c = 0.55 + Math.min(0.4, Math.abs(v - e) / Math.max(e * 0.5, 200));
        else if (col === "cur" && e > 0 && Math.abs(v - e) / e < 0.6) c = 0.8;
        else if (col === "cur" && e === 0 && v > 0 && v < 20000) c = 0.9;
        else c = 3;
        if (!o.hasDollar && v !== o.cands[0]) c += 0.05;
        if (c < best.c) best = { c, v };
      }
      return best;
    };
    const skipT = t => col === "cur" ? (t.prevCur === 0 ? 0.15 : 1.1) : 1.2;
    const skipO = 1.0;
    const n = obs.length, m = seq.length;
    const D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
    const P = Array.from({ length: n + 1 }, () => new Int8Array(m + 1));
    for (let i = 1; i <= n; i++) { D[i][0] = D[i - 1][0] + skipO; P[i][0] = 1; }
    for (let j = 1; j <= m; j++) { D[0][j] = D[0][j - 1] + skipT(seq[j - 1]); P[0][j] = 2; }
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      const a = D[i - 1][j - 1] + cost(obs[i - 1], seq[j - 1]).c, b = D[i - 1][j] + skipO, c = D[i][j - 1] + skipT(seq[j - 1]);
      if (a <= b && a <= c) { D[i][j] = a; P[i][j] = 0; } else if (b <= c) { D[i][j] = b; P[i][j] = 1; } else { D[i][j] = c; P[i][j] = 2; }
    }
    const map = new Map(), extra = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      const p = i > 0 && j > 0 ? P[i][j] : (i > 0 ? 1 : 2);
      if (p === 0) { const k = cost(obs[i - 1], seq[j - 1]); if (k.c < 3) map.set(seq[j - 1].key, { v: k.v, c: k.c }); else extra.push(obs[i - 1]); i--; j--; }
      else if (p === 1) { extra.push(obs[i - 1]); i--; }
      else j--;
    }
    return { map, extra };
  }

  function headerInfo(text, tpl) {
    const flat = String(text || "").replace(/\s+/g, " ");
    const pd = flat.match(/Pay\s*Date:?[^0-9]{0,40}(\d{1,2}\/\d{1,2}\/\d{4})/i) || flat.match(/•\s*(\d{1,2}\/\d{1,2}\/\d{4})\s*•/) || flat.match(/[«=•·]\s*(\d{1,2}\/\d{1,2}\/20\d\d)\s*[«=•·]/);
    const pp = flat.match(/Pay\s*Period:?[^0-9]{0,40}(\d{1,2}\/\d{1,2}\/\d{4})\s*[-–]\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);
    const kind = /Additional/i.test(flat) ? "Additional" : "Normal";
    const all = [...flat.matchAll(/(\d{1,2}\/\d{1,2}\/20\d\d)/g)].map(m => toISO(m[1]));
    let payDate = null, dateGuessed = false;
    if (tpl) {
      const next = addDays(tpl.payDate, 14);
      if (kind === "Additional" && all.includes(tpl.payDate)) payDate = tpl.payDate;
      else if (all.includes(next)) payDate = next;
    }
    if (!payDate && pd) { const c = toISO(pd[1]); if (!tpl || c > tpl.payDate || (kind === "Additional" && c === tpl.payDate)) payDate = c; }
    if (!payDate && tpl) { payDate = addDays(tpl.payDate, 14); dateGuessed = true; }
    return { payDate, period: pp ? [toISO(pp[1]), toISO(pp[2])] : null, kind, dateGuessed };
  }


  /* ---- Mobile-app format: one Amount column per line (this check only), section totals on the header rows, no year to date.
     Each amount is paired with the label on its row; year to date is the previous stub's plus this check. ---- */
  const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const SEC_HDR = [[/^earnings$/, "earnings"], [/^taxable\s*benefits?$/, "taxable"], [/^memo(\s*information)?$/, "memo"], [/^pre-?\s*tax\s*deductions?$/, "pretax"], [/^(after|post)-?\s*tax\s*deductions?$/, "posttax"], [/^taxes$/, "taxes"], [/^net\s*pay$/, "net"]];
  const lnorm = t => String(t).toLowerCase().replace(/[^a-z0-9+&]/g, "");
  function lsim(a, b) { if (a === b) return 1; if (!a || !b) return 0; const m = a.length, n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return 1 - prev[n] / Math.max(m, n) }
  /* the app's screen says Hr/Unit and Preview, or the page simply has one amount column instead of two */
  function isAppFormat(text, words) { const f = String(text || "");
    if (!/(Pre-?Tax\s*Deductions|Memo\s*Information|Taxable\s*Benefits|Net\s*Pay)/i.test(f)) return false;
    if (/Hr\s*\/\s*Unit|\bPreview\b/i.test(f) && !/\bYTD\b|Year\s*to\s*Date/i.test(f)) return true;
    return !!words && !findColumns(words.map(moneyToken).filter(Boolean)) }
  function parseApp(words, text, tpl, all) {
    const flat = String(text || "").replace(/\s+/g, " ");
    const md = flat.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2}),?\s*(20\d\d)\b/i);
    const pp = flat.match(/(\d{1,2}\/\d{1,2}\/20\d\d)\s*[-–]\s*(\d{1,2}\/\d{1,2}\/20\d\d)/);
    const payDate = md ? `${md[3]}-${String(MONTHS[md[1].slice(0, 3).toLowerCase()]).padStart(2, "0")}-${md[2].padStart(2, "0")}` : (pp ? toISO(pp[1]) : null);
    if (!payDate) return { error: "Couldn't find the pay date on this stub. Include the top of the stub, where the date is." };
    const W = Math.max(...words.map(w => (w.bbox || w.b).x1), 1);
    const amts = words.map(w => ({ w, t: moneyToken(w) })).filter(o => o.t && o.t.x1 > W * 0.72).map(o => o.t).sort((a, b) => a.y - b.y);
    const lab = words.map(w => ({ w, b: w.bbox || w.b })).filter(o => o.b.x1 < W * 0.6 && /[A-Za-z0-9]/.test(o.w.text) && !moneyToken(o.w));
    let sec = null, net = null; const lines = [], obs = {}, seen = new Set();
    for (const a of amts) {
      const tol = Math.max(a.h * 1.45, 12);
      const ws = lab.filter(o => Math.abs((o.b.y0 + o.b.y1) / 2 - a.y) < tol).sort((p, q) => Math.round(((p.b.y0 + p.b.y1) / 2 - (q.b.y0 + q.b.y1) / 2) / (a.h * 0.6)) || p.b.x0 - q.b.x0);
      const label = ws.map(o => o.w.text).join(" ").replace(/\s+/g, " ").trim(), v = a.cands[0];
      if (!label) continue;
      const hdr = SEC_HDR.find(([re]) => re.test(label.toLowerCase().trim()));
      if (hdr) { sec = hdr[1]; if (sec === "net") net = v; else obs[sec] = v; continue }
      if (!sec || sec === "net" || /direct\s*deposit|routing|account/i.test(label)) continue;
      const key = sec + ":" + lnorm(label); if (seen.has(key)) continue; seen.add(key);
      lines.push({ sec, label, cur: v, status: "ok", note: "" });
    }
    if (!lines.length) return { error: "Couldn't match amounts to line names. Try screenshots of the stub without zooming in." };
    /* the stub saved just before this one: its year to date carries forward */
    const stubs = (all || []).slice().sort((p, q) => p.payDate < q.payDate ? -1 : p.payDate > q.payDate ? 1 : (p.kind === "Additional") - (q.kind === "Additional"));
    const bonusOnly = lines.filter(l => l.sec === "earnings" && !/bonus|vcp|award|incent/i.test(l.label)).every(l => !l.cur) && lines.some(l => l.sec === "earnings" && /bonus|vcp|award|incent/i.test(l.label) && l.cur > 0);
    const kind = bonusOnly || stubs.some(x => x.payDate === payDate && x.kind !== "Additional") ? "Additional" : "Normal";
    const before = stubs.filter(x => x.payDate < payDate || (x.payDate === payDate && kind === "Additional" && x.kind !== "Additional"));
    const prev = before.length ? before[before.length - 1] : null, sameYear = prev && prev.payDate.slice(0, 4) === payDate.slice(0, 4);
    /* use the names already on your stubs when the read name is close, so lines line up from check to check */
    const known = {}; for (const x of stubs.slice(-12)) for (const i of x.items) (known[i.sec] = known[i.sec] || new Set()).add(i.label);
    for (const l of lines) { let best = null, bs = 0; for (const k of known[l.sec] || []) { const s2 = lsim(lnorm(k), lnorm(l.label)); if (s2 > bs) { bs = s2; best = k } }
      if (best && bs >= 0.72) l.label = best; else { l.isNew = true; l.note = "New line" } }
    for (const l of lines) { const pi = sameYear && prev.items.find(i => i.sec === l.sec && i.label === l.label); l.ytd = r2((pi && pi.ytd || 0) + l.cur); if (!l.isNew) l.status = "ok" }
    /* lines on the previous stub that weren't read here: zero on a bonus check, otherwise to be checked */
    if (prev) for (const i of prev.items) if (!lines.some(l => l.sec === i.sec && l.label === i.label)) {
      const cur = kind === "Additional" ? 0 : (i.cur || 0);
      lines.push({ sec: i.sec, label: i.label, cur, ytd: sameYear ? r2((i.ytd || 0) + cur) : cur, status: kind === "Additional" ? "derived" : "check", note: kind === "Additional" ? "Not on this check" : "Not read from the photo; assumed same as last time" });
    }
    lines.sort((p, q) => SECS.indexOf(p.sec) - SECS.indexOf(q.sec));
    const sections = {}, totals = {};
    for (const s2 of SECS) { const ls = lines.filter(l => l.sec === s2); if (!ls.length) continue; const sumC = r2(ls.reduce((a, l) => a + (l.cur || 0), 0)), sumY = r2(ls.reduce((a, l) => a + (l.ytd || 0), 0));
      sections[s2] = { obsC: obs[s2] != null ? obs[s2] : null, obsY: null, sumC, sumY, cur: obs[s2] != null ? Math.abs(obs[s2] - sumC) < 0.015 : null, ytd: null, pass: obs[s2] == null || Math.abs(obs[s2] - sumC) < 0.015 };
      totals[s2] = { cur: sumC, ytd: sumY } }
    const S = s2 => totals[s2] ? totals[s2].cur : 0, netCalc = r2(S("earnings") - S("pretax") - S("posttax") - S("taxes"));
    const netO = { cur: net != null ? net : netCalc, ytd: r2((sameYear && prev.net && prev.net.ytd || 0) + (net != null ? net : netCalc)) };
    const stub = { payDate, period: pp ? [toISO(pp[1]), toISO(pp[2])] : null, kind, payRate: prev && prev.payRate || null, filing: prev && prev.filing || null,
      items: lines.map(l => ({ sec: l.sec, label: l.label, cur: l.cur || 0, ytd: l.ytd })), totals, net: netO, source: "photo" };
    return { stub, lines, checks: { sections, netMatches: Math.abs(netO.cur - netCalc) < 0.015, unread: lines.filter(l => l.status === "check").length, consecutive: !!sameYear, appFormat: true },
      head: { payDate, kind, period: stub.period }, template: prev ? prev.payDate : null, prevStub: prev };
  }


  /* ---- Two-column statement read row by row: each line name is paired with the amounts on its own row (so a line that's new
     since the last stub can't shift the others). A tilted photo is straightened first: the tilt is measured from words that sit
     side by side on one line. ---- */
  function skewOf(words) {
    const ws = words.map(w => w.bbox || w.b).filter(b => b && b.x1 > b.x0).map(b => ({ x: (b.x0 + b.x1) / 2, x0: b.x0, x1: b.x1, y: (b.y0 + b.y1) / 2, h: b.y1 - b.y0 })).sort((a, b) => a.x0 - b.x0);
    const sl = [];
    for (let i = 0; i < ws.length; i++) { const a = ws[i]; let best = null;
      for (let j = i + 1; j < ws.length && ws[j].x0 - a.x1 < a.h * 6; j++) { const b = ws[j]; if (b.x0 < a.x1 - 2) continue; if (Math.abs(b.h - a.h) > a.h * 0.35) continue; if (Math.abs(b.y - a.y) > a.h * 0.5) continue; if (!best || b.x0 < best.x0) best = b }
      if (best && best.x - a.x > a.h * 2) sl.push((best.y - a.y) / (best.x - a.x)) }
    if (sl.length < 5) return 0; sl.sort((a, b) => a - b); return sl[sl.length >> 1] }
  function parseRows(words, text, tpl, curTpl, all) {
    const head = headerInfo(text, tpl), k = skewOf(words);
    const W = words.map(w => ({ w, b: w.bbox || w.b })).map(o => ({ t: String(o.w.text), x0: o.b.x0, x1: o.b.x1, h: o.b.y1 - o.b.y0, y: (o.b.y0 + o.b.y1) / 2 - k * (o.b.x0 + o.b.x1) / 2, m: moneyToken(o.w) }));
    const toks = W.filter(o => o.m).map(o => Object.assign({}, o.m, { y: o.y })), cols = findColumns(toks);
    if (!cols) return null;
    const hs = W.map(o => o.h).sort((a, b) => a - b), mh = hs[hs.length >> 1] || 20, gap = cols[1] - cols[0], tol = Math.max(30, gap * 0.22);
    const curT = toks.filter(t => Math.abs(t.x1 - cols[0]) < tol), ytdT = toks.filter(t => Math.abs(t.x1 - cols[1]) < tol);
    const leftMax = cols[0] - gap * 0.9;
    const lw = W.filter(o => !o.m && o.x1 < leftMax && o.h > mh * 0.5 && /[A-Za-z0-9]/.test(o.t)).sort((a, b) => a.y - b.y), rows = [];
    for (const o of lw) { const r = rows[rows.length - 1]; if (r && Math.abs(o.y - r.y) < mh * 0.55) { r.ws.push(o); r.y = (r.y * (r.ws.length - 1) + o.y) / r.ws.length } else rows.push({ y: o.y, ws: [o] }) }
    rows.forEach(r => { r.ws.sort((a, b) => a.x0 - b.x0); r.label = r.ws.map(o => o.t).join(" ").replace(/\s+/g, " ").trim() });
    /* A curled or tilted photo drifts the amounts down (or up) from their names as you go down the page, sometimes by
       more than a row. Pair names and amounts in order, letting the gap between them change only a little from one
       row to the next, and skip names or amounts that have no partner. */
    const ds = []; for (let i = 1; i < rows.length; i++) ds.push(rows[i].y - rows[i - 1].y); ds.sort((a, b) => a - b);
    const pitch = Math.max(mh * 1.2, ds[ds.length >> 1] || mh * 1.6);
    const align = arr => { const T = arr.slice().sort((a, b) => a.y - b.y), n = rows.length, m = T.length, INF = 1e18;
      const D = [...Array(n + 1)].map(() => Array(m + 1).fill(null)); D[0][0] = { c: 0, off: 0, from: null };
      const put = (i, j, c, off, from) => { const o = D[i][j]; if (!o || c < o.c) D[i][j] = { c, off, from } };
      for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const s0 = D[i][j]; if (!s0) continue;
        if (i < n) put(i + 1, j, s0.c + 1, s0.off, [i, j, 0]);
        if (j < m) put(i, j + 1, s0.c + 1, s0.off, [i, j, 0]);
        if (i < n && j < m) { const d = T[j].y - rows[i].y, e = Math.abs(d - s0.off); if (e < pitch * 0.45) put(i + 1, j + 1, s0.c + e / (pitch * 0.3), d, [i, j, 1]) } }
      const out = new Map(); let i = n, j = m; while (D[i][j] && D[i][j].from) { const [pi, pj, mt] = D[i][j].from; if (mt) out.set(rows[pi], T[pj]); i = pi; j = pj } return out };
    const curA = align(curT), ytdA = align(ytdT), pick = (A, r) => A.get(r) || null;
    let sec = null, started = false; const lines = [], obs = {}, obsY = {}; let net = null, netY = null;
    /* headings are often half-read ("axable Benefits", "Tax Deductions"), so match them loosely */
    const hdrOf = lab => { const n = lnorm(lab), lo = lab.toLowerCase(); if (n.length < 3 || n.length > 22) return null;
      if (/deduction/.test(lo)) return /after|post/.test(lo) ? "posttax" : "pretax";
      const H = [["earnings", "earnings"], ["taxablebenefits", "taxable"], ["benefits", "taxable"], ["memoinformation", "memo"], ["information", "memo"], ["taxes", "taxes"], ["netpay", "net"]];
      for (const [h, sc] of H) if (lsim(n, h) >= (h.length > 8 ? 0.72 : 0.8)) return sc; return null };
    const knownAll = []; for (const x of (all || []).slice(-12).concat(tpl ? [tpl] : [])) for (const i of x.items) if (!knownAll.some(q => q.sec === i.sec && q.label === i.label)) knownAll.push({ sec: i.sec, label: i.label });
    const secOfKnown = lab => { let b = null, bs = 0; for (const q of knownAll) { const v = lsim(lnorm(q.label), lnorm(lab)); if (v > bs) { bs = v; b = q } } return bs >= 0.8 ? b.sec : null };
    const stubs = (all || []).slice().sort((p, q) => p.payDate < q.payDate ? -1 : p.payDate > q.payDate ? 1 : (p.kind === "Additional") - (q.kind === "Additional"));
    const before = stubs.filter(x => x.payDate < head.payDate || (x.payDate === head.payDate && head.kind === "Additional" && x.kind !== "Additional")), prev = before.length ? before[before.length - 1] : tpl;
    const sameYear = prev && head.payDate && prev.payDate.slice(0, 4) === head.payDate.slice(0, 4);
    /* stubs missing in between: year to date can't tell us what this check paid */
    const consec = sameYear && (head.kind === "Additional" ? prev.payDate === head.payDate : (Date.parse(head.payDate) - Date.parse(prev.payDate)) / 864e5 <= 16);
    for (const r of rows) {
      const ks = secOfKnown(r.label), hs = ks ? null : hdrOf(r.label);
      if (hs) { started = true; sec = hs; const c = pick(curA, r), y = pick(ytdA, r); if (sec === "net") { net = c ? c.cands[0] : null; netY = y ? y.cands[0] : null } else { if (c) obs[sec] = c.cands[0]; if (y) obsY[sec] = y.cands[0] } continue }
      if (ks) { started = true; sec = ks }
      else if (started && /\bw\s*[\/il1|]?\s*h\b/i.test(r.label)) sec = "taxes";
      if (!started || !sec || sec === "net" || /direct\s*deposit|routing|account|hours|rate|amount/i.test(r.label)) continue;
      if (r.label.length < 2) continue;
      const c = pick(curA, r), y = pick(ytdA, r);
      if (!c && !y && !ks) continue;
      lines.push({ y: r.y, sec, label: r.label, cur: c ? c.cands[0] : 0, ytd: y ? y.cands[0] : null, curRead: !!c, ytdRead: !!y, ct: c, yt: y, status: "ok", note: "" });
    }
    if (lines.length < 5) return null;
    const known = {}; for (const x of stubs.slice(-12).concat(tpl ? [tpl] : [])) for (const i of x.items) (known[i.sec] = known[i.sec] || new Set()).add(i.label);
    const seen = new Set();
    for (const l of lines) { let best = null, bs = 0; for (const kk of known[l.sec] || []) { const s2 = lsim(lnorm(kk), lnorm(l.label)); if (s2 > bs) { bs = s2; best = kk } }
      if (best && bs >= 0.72 && !seen.has(l.sec + best)) l.label = best; else { l.isNew = true; l.note = "New line" } seen.add(l.sec + l.label) }
    /* a garbled name: if last stub's year to date plus this check gives the year to date read here, it's that line */
    if (sameYear) for (const l of lines.filter(x => x.isNew && x.ytd != null)) { const cand = prev.items.filter(i => !lines.some(q => q !== l && q.sec === i.sec && q.label === i.label) && (i.ytd || 0) > 0 && Math.abs(r2((i.ytd || 0) + (l.cur || 0)) - l.ytd) < 0.015);
      const c1 = cand.filter(i => i.sec === l.sec), cc = c1.length ? c1 : cand;
      if (cc.length === 1) { l.label = cc[0].label; l.sec = cc[0].sec; l.isNew = false; l.note = "" } }
    /* the net pay row read as a stray line at the bottom */
    if (net == null) { const sumOf = (s2, ex) => lines.filter(l => l.sec === s2 && l !== ex).reduce((a, l) => a + (l.cur || 0), 0);
      const st = lines.filter(l => l.isNew && l.cur > 0 && Math.abs(r2(sumOf("earnings", l) - sumOf("pretax", l) - sumOf("posttax", l) - sumOf("taxes", l)) - l.cur) < 0.015).sort((p, q) => q.y - p.y)[0];
      if (st) { net = st.cur; if (st.ytdRead && st.ytd !== st.cur) netY = st.ytd; lines.splice(lines.indexOf(st), 1) } }
    /* still unnamed: pair with last stub's lines that weren't found, by likeness and then by order */
    for (const s2 of SECS) { const nw = lines.filter(l => l.sec === s2 && l.isNew), miss = (prev ? prev.items : []).filter(i => i.sec === s2 && !lines.some(l => l.sec === s2 && l.label === i.label));
      for (const l of nw.slice()) { let b = null, bs = 0; for (const i of miss) { const v = lsim(lnorm(i.label), lnorm(l.label)); if (v > bs) { bs = v; b = i } }
        if (b && bs >= 0.45) { l.label = b.label; l.isNew = false; l.note = ""; miss.splice(miss.indexOf(b), 1); nw.splice(nw.indexOf(l), 1) } }
      if (nw.length && nw.length === miss.length) nw.forEach((l, i) => { l.label = miss[i].label; l.isNew = false; l.note = "" }) }
    /* a section whose read amounts already add up to its total: anything not read there is zero this check */
    const zeroed = new Set(); for (const s2 of SECS) { if (obs[s2] == null) continue; const ls = lines.filter(l => l.sec === s2);
      if (ls.some(l => !l.curRead) && Math.abs(r2(ls.filter(l => l.curRead).reduce((a, l) => a + l.cur, 0)) - obs[s2]) < 0.015) ls.filter(l => !l.curRead).forEach(l => { l.cur = 0; zeroed.add(l) }) }
    for (const l of lines) { const pi = sameYear && prev.items.find(i => i.sec === l.sec && i.label === l.label), py = pi ? pi.ytd || 0 : 0;
      if (zeroed.has(l) || (!consec && l.ytd != null)) { if (!l.curRead && !zeroed.has(l)) { l.status = "check"; l.note = "This check not read" } continue }
      if (l.ytd == null) { l.ytd = r2(py + l.cur); l.status = "check"; l.note = "Year to date not read" }
      else if (sameYear && Math.abs(r2(py + l.cur) - l.ytd) > 0.015) { if (!l.curRead && Math.abs(l.ytd - py) > 0.015) { l.cur = r2(l.ytd - py); l.status = "derived"; l.note = "This check worked out from year to date" } else if (!l.isNew) { l.status = "check"; l.note = "Doesn't match last stub plus this check" } } }
    if (prev) for (const i of prev.items) if (!lines.some(l => l.sec === i.sec && l.label === i.label)) lines.push({ sec: i.sec, label: i.label, cur: 0, ytd: sameYear ? i.ytd || 0 : 0, status: "check", note: "Not found in the photo" });
    lines.sort((p, q) => SECS.indexOf(p.sec) - SECS.indexOf(q.sec));
    /* a line whose name wasn't read at all: an amount nobody claimed that makes the section total add up */
    const usedY = new Set([...ytdA.values()]), usedC = new Set([...curA.values()]);
    for (const s2 of SECS) { const ls = lines.filter(l => l.sec === s2), miss = ls.filter(l => l.note === "Not found in the photo"); if (miss.length !== 1) continue;
      const ys = ls.filter(l => l.y != null).map(l => l.y); if (!ys.length) continue; const lo = Math.min(...ys) - pitch, hi = Math.max(...ys) + pitch * 1.5, l = miss[0];
      if (obsY[s2] != null) { const sy = ls.reduce((a, q) => a + (q.ytd || 0), 0) - (l.ytd || 0), t = ytdT.find(t => !usedY.has(t) && t.y > lo && t.y < hi && Math.abs(r2(sy + t.cands[0]) - obsY[s2]) < 0.015);
        if (t) { usedY.add(t); l.ytd = t.cands[0]; l.status = "derived"; l.note = "Name not read; amount fits the section total" } }
      if (obs[s2] != null) { const sc = ls.reduce((a, q) => a + (q.cur || 0), 0) - (l.cur || 0), t = curT.find(t => !usedC.has(t) && t.y > lo && t.y < hi && Math.abs(r2(sc + t.cands[0]) - obs[s2]) < 0.015);
        if (t && t.cands[0] !== 0) { usedC.add(t); l.cur = t.cands[0] } } }
    const sections = {}, totals = {};
    for (const s2 of SECS) { const ls = lines.filter(l => l.sec === s2); if (!ls.length) continue; const sumC = r2(ls.reduce((a, l) => a + (l.cur || 0), 0)), sumY = r2(ls.reduce((a, l) => a + (l.ytd || 0), 0));
      const oc = obs[s2] != null ? obs[s2] : (ls.some(l => l.curRead) ? null : 0), oy = obsY[s2] != null ? obsY[s2] : null;
      const cOk = oc == null ? null : Math.abs(oc - sumC) < 0.015, yOk = oy == null ? null : Math.abs(oy - sumY) < 0.015;
      if (cOk || yOk) ls.forEach(l => { if (l.status === "check" && l.note !== "Not found in the photo") { l.status = "derived"; l.note = "Confirmed by the section total" } });
      sections[s2] = { obsC: oc, obsY: oy, sumC, sumY, cur: cOk, ytd: yOk, pass: yOk === true || cOk === true || (yOk == null && cOk == null) }; totals[s2] = { cur: sumC, ytd: sumY } }
    const S = s2 => totals[s2] ? totals[s2].cur : 0, netCalc = r2(S("earnings") - S("pretax") - S("posttax") - S("taxes"));
    if (net != null && Math.abs(net - netCalc) < 0.015) lines.forEach(l => { if (l.status === "check" && !l.curRead && !l.cur && l.note !== "Not found in the photo") { l.status = "derived"; l.note = "Nothing this check (net pay adds up)" } });
    const netO = { cur: net != null ? net : netCalc, ytd: netY != null ? netY : r2((sameYear && prev.net && prev.net.ytd || 0) + (net != null ? net : netCalc)) };
    const stub = { payDate: head.payDate, period: head.period, kind: head.kind, payRate: prev && prev.payRate || null, filing: prev && prev.filing || null,
      items: lines.map(l => ({ sec: l.sec, label: l.label, cur: l.cur || 0, ytd: l.ytd })), totals, net: netO, source: "photo" };
    return { stub, lines, checks: { sections, netMatches: Math.abs(netO.cur - netCalc) < 0.015, unread: lines.filter(l => l.status === "check").length, consecutive: !!sameYear, rows: true },
      head, template: prev ? prev.payDate : null, prevStub: prev };
  }
  const score = r => r && !r.error ? Object.values(r.checks.sections || {}).filter(x => x.ytd === true || x.cur === true).length * 10 + (r.checks.netMatches ? 15 : 0) - (r.checks.unread || 0) : -1e9;

  /* Main entry: the row-by-row reading and the template-order reading both run; the one whose totals check out better wins. */
  function parse(words, text, tpl, curTpl, all) {
    if (!tpl) return { error: "Add at least one stub by paste or backup first, so the photo has a format to follow." };
    if (isAppFormat(text, words)) { const r = parseApp(words, text, tpl, all); if (!r.error || /Hr\s*\/\s*Unit|\bPreview\b/i.test(String(text))) return r }
    let a = null; try { a = parseRows(words, text, tpl, curTpl, all) } catch (e) { a = null }
    const b = parseSeq(words, text, tpl, curTpl);
    return a && score(a) >= score(b) ? a : b }
  function parseSeq(words, text, tpl, curTpl) {
    if (!tpl) return { error: "Add at least one stub by paste or backup first, so the photo has a format to follow." };
    const head = headerInfo(text, tpl);
    let toks = words.map(moneyToken).filter(Boolean);
    const earnWord = words.find(w => /^Earnings$/i.test(String(w.text).trim()));
    if (earnWord) { const yb = (earnWord.bbox || earnWord.b); toks = toks.filter(t => t.y >= yb.y0 - (yb.y1 - yb.y0) * 1.5); }
    const cols = findColumns(toks);
    if (!cols) return { error: "Couldn't find the amount columns. Try a straighter, closer photo of just the statement." };
    const tol = Math.max(30, (cols[1] - cols[0]) * 0.22);
    const curObs = [], ytdObs = [];
    for (const t of toks) {
      const d1 = Math.abs(t.x1 - cols[0]), d2 = Math.abs(t.x1 - cols[1]);
      if (Math.min(d1, d2) > tol) continue;
      (d1 < d2 ? curObs : ytdObs).push(t);
    }
    curObs.sort((a, b) => a.y - b.y); ytdObs.sort((a, b) => a.y - b.y);
    const curSeqT = templateSeq(tpl, "cur", head.kind === "Additional" ? null : curTpl);
    if (head.kind === "Additional") curSeqT.forEach(t => t.prevCur = 0);
    const curA = align(curObs, curSeqT, "cur");
    const curSeen = new Map([...curA.map].map(([k, o]) => [k, o.v]));
    const ytdSeqT = templateSeq(tpl, "ytd", head.kind === "Additional" ? null : curTpl);
    if (head.kind === "Additional") ytdSeqT.forEach(t => t.prevCur = 0);
    const ytdA = align(ytdObs, ytdSeqT, "ytd", curSeen);

    const consecutive = head.payDate === addDays(tpl.payDate, 14) || (head.payDate === tpl.payDate && head.kind === "Additional");
    const lines = [];
    for (const sec of SECS) for (const i of tpl.items.filter(x => x.sec === sec)) {
      const key = sec + ":" + i.label, y = ytdA.map.get(key), c = curA.map.get(key);
      const prevY = i.ytd || 0;
      const L = { sec, label: i.label, cur: null, ytd: null, status: "check", note: "" };
      if (y && consecutive) {
        L.ytd = y.v; L.cur = r2(y.v - prevY);
        const ci = (head.kind === "Additional" ? null : (curTpl || tpl).items.find(x => x.sec === sec && x.label === i.label));
        const expCur = head.kind === "Additional" ? 0 : (ci ? ci.cur || 0 : 0);
        if (c && Math.abs(c.v - L.cur) < 0.015) L.status = "ok";
        else if (Math.abs(L.cur - expCur) < 0.015) L.status = "ok";
        else { L.status = "check"; L.note = "Changed from last check; confirm"; L.changed = true; }
      } else if (c && consecutive) { L.cur = c.v; L.ytd = r2(prevY + c.v); L.status = "derived"; }
      else if (y) { const ci = (curTpl || tpl).items.find(x => x.sec === sec && x.label === i.label); L.ytd = y.v; L.cur = c ? c.v : (ci ? ci.cur || 0 : 0); L.status = c ? "derived" : "check"; if (!c) L.note = "This check's amount assumed same as last time"; }
      else if (c) { L.cur = c.v; L.ytd = null; L.status = "check"; L.note = "Year-to-date not read"; }
      else { const ci = (curTpl || tpl).items.find(x => x.sec === sec && x.label === i.label); L.cur = head.kind === "Additional" ? 0 : (ci ? ci.cur || 0 : 0); L.ytd = consecutive ? r2(prevY + L.cur) : null; L.status = "check"; L.note = "Not read from photo; assumed same as last check"; }
      lines.push(L);
    }

    // New lines not on the previous stub: an unmatched year-to-date amount that makes a section add up.
    const W = Math.max(...words.map(w => (w.bbox || w.b).x1), 1);
    const totY = {}; for (const sec of SECS) { const o = ytdObs.find(t => { const m = ytdA.map.get("T:" + sec); return m && t.cands.includes(m.v); }); if (o) totY[sec] = o.y; }
    const secOfY = y => { let best = null; for (const sec of SECS) if (totY[sec] != null && totY[sec] <= y + 4) best = sec; return best; };
    const HDR = /^(Earnings|Taxable|Benefits|Memo|Information|Pre-?Tax|Deductions|Taxes|Net|Pay)$/i;
    const labelAt = y => {
      const lw = words.map(w => ({ w, b: w.bbox || w.b })).filter(o => o.b.x1 < W * 0.36 && /[A-Za-z]/.test(o.w.text) && Math.abs((o.b.y0 + o.b.y1) / 2 - y) < 80)
        .map(o => ({ t: o.w.text, x: o.b.x0, cy: (o.b.y0 + o.b.y1) / 2, h: o.b.y1 - o.b.y0 })).sort((p, q) => p.cy - q.cy);
      const rows = [];
      for (const o of lw) { const r = rows[rows.length - 1]; if (r && Math.abs(o.cy - r.cy) < Math.max(6, o.h * 0.5)) { r.ws.push(o); r.cy = (r.cy * (r.ws.length - 1) + o.cy) / r.ws.length; } else rows.push({ cy: o.cy, ws: [o] }); }
      const cand = rows.map(r => ({ d: Math.abs(r.cy - y), txt: r.ws.sort((p, q) => p.x - q.x).map(o => o.t).filter(t => !HDR.test(t)).join(" ").replace(/[^A-Za-z0-9&+/ \-]/g, "").trim() })).filter(c => c.txt.length > 1).sort((p, q) => p.d - q.d);
      return cand.length ? cand[0].txt : "";
    };
    for (const ex of ytdA.extra) {
      const sec = secOfY(ex.y); if (!sec || sec === "net") continue;
      const ty = ytdA.map.get("T:" + sec); if (!ty) continue;
      const ls = lines.filter(l => l.sec === sec);
      const sumY = ls.reduce((a, l) => a + (l.ytd || 0), 0);
      const v = ex.cands.find(c => Math.abs(sumY + c - ty.v) < 0.015);
      if (v == null) continue;
      const cx = curA.extra.find(t => t.cands.includes(v) && Math.abs(t.y - ex.y) < 120);
      const name = labelAt(cx ? cx.y : ex.y) || "New line";
      const idx = lines.lastIndexOf(ls[ls.length - 1]);
      lines.splice(idx + 1, 0, { sec, label: name, cur: consecutive ? v : (cx ? v : 0), ytd: v, status: "check", note: name === "New line" ? "New on this stub; name it" : "New on this stub; confirm the name", isNew: true });
    }

    // Section totals: verify, and solve a single unknown line per section from the observed total.
    const totals = {}, sectionOk = {};
    for (const sec of SECS) {
      const ls = lines.filter(l => l.sec === sec); if (!ls.length) continue;
      const ty = ytdA.map.get("T:" + sec), tc = curA.map.get("T:" + sec);
      const obsY = ty ? ty.v : null, obsC = tc ? tc.v : null;
      const unk = ls.filter(l => l.status === "check");
      const pre = r2(ls.reduce((a, l) => a + (l.ytd || 0), 0));
      if (obsY != null && Math.abs(obsY - pre) < 0.015) ls.forEach(l => { if (l.status === "check" && l.ytd != null && l.changed) { l.status = "derived"; l.note = "Changed from last check; confirmed by the section total"; } });
      if (unk.length === 1 && obsY != null && consecutive && !unk[0].isNew) {
        const u = unk[0], prev = tpl.items.find(i => i.sec === sec && i.label === u.label);
        const rest = ls.filter(l => l !== u).reduce((a, l) => a + (l.ytd || 0), 0);
        const y2 = r2(obsY - rest), c2 = r2(y2 - (prev && prev.ytd || 0));
        if (c2 >= 0 && y2 >= 0) { u.ytd = y2; u.cur = c2; u.status = "derived"; u.note = "Solved from the section total"; }
      }
      const sumY = r2(ls.reduce((a, l) => a + (l.ytd || 0), 0)), sumC = r2(ls.reduce((a, l) => a + (l.cur || 0), 0));
      totals[sec] = { cur: obsC != null ? obsC : sumC, ytd: obsY != null ? obsY : sumY };
      const yOk = obsY == null ? null : Math.abs(obsY - sumY) < 0.015;
      const cOk = obsC == null ? null : Math.abs(obsC - sumC) < 0.015;
      sectionOk[sec] = { ytd: yOk, cur: cOk, sumY, sumC, obsY, obsC, pass: yOk === true || cOk === true || (yOk == null && cOk == null) };
      if (yOk || cOk) ls.forEach(l => { if (l.status === "check" && l.ytd != null) { l.status = "derived"; l.note = "Confirmed by the section total"; } });
    }
    const S = sec => lines.filter(l => l.sec === sec).reduce((a, l) => a + (l.cur || 0), 0);
    const SY = sec => lines.filter(l => l.sec === sec).reduce((a, l) => a + (l.ytd || 0), 0);
    const netCalc = r2(S("earnings") - S("pretax") - S("posttax") - S("taxes"));
    const nc = curA.map.get("NET") || curA.map.get("NET2"), ny = ytdA.map.get("NET");
    const prevNetY = tpl.net && tpl.net.ytd || 0;
    const netYCalc = r2(SY("earnings") - SY("pretax") - SY("posttax") - SY("taxes"));
    const net = { cur: nc ? nc.v : netCalc, ytd: ny ? ny.v : (consecutive ? r2(prevNetY + netCalc) : netYCalc) };
    const checks = {
      sections: sectionOk,
      netMatches: Math.abs(net.cur - netCalc) < 0.015,
      netYtdMatches: ny ? Math.abs(ny.v - netYCalc) < 0.015 : null,
      unread: lines.filter(l => l.status === "check").length,
      extras: ytdA.extra.length + curA.extra.length,
      consecutive
    };
    const stub = {
      payDate: head.payDate, period: head.period || (consecutive && head.kind !== "Additional" ? [addDays(tpl.period ? tpl.period[0] : tpl.payDate, 14), addDays(tpl.period ? tpl.period[1] : tpl.payDate, 14)] : null),
      kind: head.kind, payRate: tpl.payRate || null, filing: tpl.filing || null,
      items: lines.map(l => ({ sec: l.sec, label: l.label, cur: l.cur == null ? 0 : l.cur, ytd: l.ytd })),
      totals, net, source: "photo"
    };
    return { stub, lines, checks, head, template: tpl.payDate };
  }

  const api = { parse, parseRows, parseSeq, skewOf, moneyToken, findColumns, templateSeq, align, headerInfo, isAppFormat };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.PXR_OCR = api;
})(typeof self !== "undefined" ? self : this);
