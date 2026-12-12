// CSIR-NET Chemical Sciences mock test: paper assembly, timed exam screen, scoring and review.
// Adapted from the physics hub.
// Parts B and C: question images cut from the Badgujar book by tools/build_mock_bank.py (private, not in git).
// Official CSIR papers 2015-2019 (all parts, and the past-paper mode): tools/pyq/run.py (private, not in git).
// Part A: MOCK_APT and MOCK_GEN from mock-aptitude.js.
// Saved in the progress file: S.mockLive (running attempt), S.mockLast, S.mockHist, S.mockSeen.
(() => {
  const RULES = { A: { pos: 2, neg: 0.5 }, B: { pos: 2, neg: 0.5 }, C: { pos: 4, neg: 1 } };
  const MODES = {
    full: { name: "Full paper (Parts A, B and C)", mins: 180, parts: { A: [20, 15], B: [40, 35], C: [60, 25] } },
    half: { name: "Half paper (Parts A, B and C)", mins: 90, parts: { A: [10, 8], B: [20, 17], C: [30, 12] } },
    partC: { name: "Part C sprint", mins: 75, parts: { C: [30, 15] } },
    partB: { name: "Part B sprint", mins: 40, parts: { B: [20, 17] } },
    partA: { name: "Part A sprint", mins: 30, parts: { A: [20, 15] } },
    unit: { name: "Unit test", parts: {} },
    past: { name: "Past paper", mins: 180, parts: {} },
  };
  // Book topic -> hub module, and the lesson that teaches it (if there is one).
  const TOPIC = { 1: [1, "qchem-01"], 2: [3, "inorg-01"], 3: [1, "qchem-06"], 4: [3, "inorg-01"], 5: [4, "coord-01"],
    6: [4, ""], 7: [4, "coord-01"], 8: [4, "coord-02"], 9: [3, "inorg-02"], 10: [4, ""], 11: [2, "spec-01"],
    12: [2, "spec-02"], 13: [2, "spec-03"], 14: [5, "org-01"], 15: [5, ""], 16: [5, "org-02"], 17: [6, "ospec-01"],
    18: [6, "ospec-02"], 19: [6, "ospec-02"], 20: [6, ""], 21: [8, ""] };
  const ATTEMPT = { A: 15, B: 35, C: 25 };
  const UNITS = [1, 2, 3, 4, 5, 6, 8];

  const R = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = R(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ---------- question pool ----------
  const bank = () => window.MOCKBANK || { topics: {}, q: [] };
  const official = () => window.MOCKOFFICIAL || { papers: {}, q: [] };
  const topicName = (t) => (t === 21 ? "Physical chemistry" : bank().topics[t] || "");
  function fromOfficial(q) {
    const [mod, lesson] = q.s === "A" ? [0, ""] : TOPIC[q.t] || [1, ""];
    return { id: q.id, sec: q.s, mod, lesson, topic: q.s === "A" ? "Official paper" : topicName(q.t), t: q.t, off: q, level: 1 };
  }
  function pool() {
    const out = [...(window.MOCK_APT || [])].map((q) => ({ ...q, level: 1 }));
    for (const g of window.MOCK_GEN || []) out.push({ id: g.id, sec: g.sec, mod: 0, lesson: "", topic: g.topic, gen: g.make, level: 1 });
    // A book question that also sits in an official paper is used once, with the official key.
    const twins = new Set(official().q.map((q) => q.dup));
    for (const q of official().q) out.push(fromOfficial(q));
    for (const q of bank().q.filter((x) => !twins.has(x.id))) {
      const [mod, lesson] = TOPIC[q.t] || [1, ""];
      out.push({ id: q.id, sec: q.s, mod, lesson, topic: bank().topics[q.t] || "", t: q.t, img: q, level: 1 });
    }
    return out;
  }

  // Least-seen first, harder first among equals, random within that.
  const rank = (list) => {
    const seen = HUB.S.mockSeen || {};
    return shuffle(list).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0) || b.level - a.level);
  };

  // Parts B and C take one question from each book topic in turn, so a paper covers the whole book
  // and large topics come round more often only after every topic has had its turn.
  function spread(list, n) {
    const groups = new Map();
    for (const q of rank(list)) { if (!groups.has(q.t)) groups.set(q.t, []); groups.get(q.t).push(q); }
    const root_n = (t) => Math.sqrt(list.filter((q) => q.t === t).length);
    // Physical chemistry is one topic here but a large slice of the real paper, so it gets a fixed larger share.
    const others = [...groups.keys()].filter((t) => t !== 21).reduce((sum, t) => sum + root_n(t), 0);
    const size = (g) => (g.length && g[0].t === 21 && others ? 0.28 * others : root_n(g.length ? g[0].t : 0) || 1);
    const chosen = [], taken = new Map();
    while (chosen.length < n) {
      let best = null;
      for (const g of shuffle([...groups.values()])) {
        if (!g.length) continue;
        const score = (taken.get(g[0].t) || 0) / size(g);
        if (!best || score < best.score) best = { g, score };
      }
      if (!best) break;
      const q = best.g.shift();
      taken.set(q.t, (taken.get(q.t) || 0) + 1);
      chosen.push(q);
    }
    return chosen.sort((a, b) => a.mod - b.mod || a.t - b.t);
  }

  function pickSection(all, sec, n) {
    const mine = all.filter((q) => q.sec === sec);
    return sec === "A" ? rank(mine).slice(0, n) : spread(mine, n);
  }

  const LETTERS = ["a", "b", "c", "d"];

  // Freeze one question: run its generator and shuffle the options. Book images keep their printed order.
  function freeze(item) {
    const base = { id: item.id, sec: item.sec, mod: item.mod, lesson: item.lesson || "", topic: item.topic };
    if (item.img) {
      const q = item.img;
      return { ...base, img: q.id, page: q.p, opts: LETTERS.map((l) => `(${l})`), ans: LETTERS.indexOf(q.k),
        note: q.note || "", doubt: q.doubt || "", exam: q.ex || "" };
    }
    if (item.off) {
      const q = item.off;
      return { ...base, img: `official/${q.id}`, qno: q.n, paper: official().papers[q.paper].name, opts: ["(1)", "(2)", "(3)", "(4)"],
        ans: q.k[0] - 1, also: q.k.slice(1).map((k) => k - 1) };
    }
    const g = item.gen ? { ...item, ...item.gen(R) } : item;
    const order = shuffle([0, 1, 2, 3]);
    return { ...base, q: g.q, sol: g.sol, opts: order.map((i) => g.opts[i]), ans: order.indexOf(0) };
  }

  const stem = (q) => (q.img ? `<p><img class="mk-img" src="library/mock/${q.img}.webp" alt="${q.paper ? `Question ${q.qno}, ${q.paper}` : `Question from the book, page ${q.page}`}"></p>` : `<p>${q.q}</p>`);
  const label = (q, k, o) => (q.img ? `<b>${o}</b>` : `<b>(${k + 1})</b> ${o}`);
  const solution = (q) => {
    if (!q.img) return q.sol;
    if (q.paper) return `Official CSIR final answer key: <b>(${[q.ans, ...q.also].map((k) => k + 1).join(" or ")})</b>. ${q.paper} paper, question ${q.qno}. The key gives no worked solution.`;
    const lines = [`Printed answer key: <b>(${LETTERS[q.ans]})</b>. Badgujar, page ${q.page}${q.exam ? ` · ${q.exam}` : ""}.`];
    if (q.note) lines.push(`<b>Corrected key.</b> ${q.note}`);
    if (q.doubt) lines.push(`<b>Disputed.</b> The book's own worked solution says (${q.doubt}). Solve it yourself before trusting either.`);
    lines.push(`<a href="library/badgujar-2024.pdf#page=${q.page + 9}" target="_blank">Open this page of the book</a> (the worked solutions follow the answer key of the topic).`);
    return lines.join("<br>");
  };

  function buildPaper(mode, unit) {
    const all = pool();
    const parts = {};
    let items = [], mins = MODES[mode].mins;
    if (mode === "past") {
      const mine = official().q.filter((q) => q.paper === unit).sort((a, b) => a.n - b.n).map(fromOfficial);
      items = mine;
      for (const s of ["A", "B", "C"]) { const n = mine.filter((q) => q.sec === s).length; parts[s] = [n, Math.min(ATTEMPT[s], n)]; }
    } else if (mode === "unit") {
      const mine = all.filter((q) => q.mod === unit);
      items = [...spread(mine.filter((q) => q.sec === "B"), 10), ...spread(mine.filter((q) => q.sec === "C"), 10)];
      for (const s of ["B", "C"]) { const n = items.filter((q) => q.sec === s).length; if (n) parts[s] = [n, n]; }
      mins = Math.ceil(items.reduce((t, q) => t + (q.sec === "C" ? 4 : 2), 0));
    } else {
      for (const [sec, [n, max]] of Object.entries(MODES[mode].parts)) {
        const got = pickSection(all, sec, n);
        items.push(...got);
        parts[sec] = [got.length, Math.min(max, got.length)];
      }
    }
    return { mode, unit, parts, mins, qs: items.map(freeze) };
  }

  // ---------- screens ----------
  let root, tick = null, shownAt = 0;
  const S = () => HUB.S;
  const live = () => S().mockLive;
  const clock = (s) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return `${h ? h + ":" : ""}${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  const paperName = (L) => MODES[L.mode].name + (L.mode === "unit" ? `: ${modName(L.unit)}` : L.mode === "past" ? `: ${(official().papers[L.unit] || {}).name || L.unit}` : "");
  const modName = (m) => (m === 0 ? "General Aptitude" : (window.MODULES || [])[m] || "Unit " + m);
  const missing = () => (window.MOCKBANK ? "" : `<div class="hint">Parts B and C are not built on this computer yet. Put the Badgujar PDF in <code>library/</code> and run <code>python tools/build_mock_bank.py</code>.</div>`);
  const marksText = (sec) => `+${RULES[sec].pos} / −${RULES[sec].neg}`;

  function home() {
    clearInterval(tick);
    const units = UNITS;
    const hist = (S().mockHist || []).slice().reverse();
    const count = pool();
    const papers = Object.entries(official().papers);
    const phys = official().q.filter((q) => q.t === 21).length;
    const past = papers.length ? `<h2>Past papers</h2>
      <p class="meta">The official CSIR paper in its own order, with the official key: 180 minutes, attempt 15 of Part A, 35 of Part B and 25 of Part C. A few questions that could not be cut cleanly from the scan are left out, so the numbering on screen can differ from the number printed on a question.</p>
      <div class="walkctl"><select class="btn" id="mk-paper">${papers.map(([k, p]) => `<option value="${k}">${p.name} · ${p.got} of ${p.total} questions</option>`).join("")}</select><button class="btn primary" id="mk-papergo">Start past paper</button></div>`
      : `<div class="hint">The official past papers are not built on this computer. Run <code>python tools/pyq/run.py</code>.</div>`;
    root.innerHTML = `
      <p class="meta">Marking: Part A +2 / −0.5 · Part B +2 / −0.5 · Part C +4 / −1. Attempt limits are enforced and the clock keeps running if you close the page. Bank: ${count.filter((q) => q.sec === "B").length} Part B and ${count.filter((q) => q.sec === "C").length} Part C questions from the book and the official papers, and ${count.filter((q) => q.sec === "A").length} Part A questions.</p>
      ${missing()}
      <p class="meta">${phys ? `Physical chemistry (thermodynamics, kinetics, electrochemistry and so on) comes only from the official papers: ${phys} questions. The book has none. Official questions are sorted into units automatically, so a unit label can be wrong.` : "The book has no physical chemistry beyond quantum chemistry, group theory, spectroscopy and solid state, so these papers do not test thermodynamics, kinetics, electrochemistry, statistical mechanics or polymers. The real paper does."}</p>
      <div class="grid">
        ${["full", "half", "partC", "partB", "partA"].map((k) => {
          const m = MODES[k];
          return `<button class="card mk-start" data-mode="${k}"><b>${m.name}</b><span class="st">${m.mins} min · ${Object.entries(m.parts).map(([s, [n, a]]) => `${s}: ${a} of ${n}`).join(" · ")}</span></button>`;
        }).join("")}
      </div>
      ${past}
      <h2>Unit test</h2>
      <p class="meta">Up to 10 Part B and 10 Part C questions from one unit, least-seen first.</p>
      <div class="walkctl"><select class="btn" id="mk-unit">${units.map((u) => `<option value="${u}">${u} · ${modName(u)}</option>`).join("")}</select><button class="btn primary" id="mk-unitgo">Start unit test</button></div>
      ${S().mockLast ? `<h2>Last attempt</h2><button class="btn" id="mk-review">Review solutions</button>` : ""}
      ${hist.length ? `<h2>History</h2><table><tr><th>Date</th><th>Paper</th><th>Score</th><th>Correct</th><th>Wrong</th><th>Time used</th></tr>${hist.map((h) => `<tr><td>${h.date}</td><td>${h.name}</td><td>${h.score} / ${h.max}</td><td>${h.right}</td><td>${h.wrong}</td><td>${clock(h.secs)}</td></tr>`).join("")}</table>` : ""}`;
    root.querySelectorAll(".mk-start").forEach((b) => (b.onclick = () => start(b.dataset.mode)));
    root.querySelector("#mk-unitgo").onclick = () => start("unit", +root.querySelector("#mk-unit").value);
    const pg = root.querySelector("#mk-papergo");
    if (pg) pg.onclick = () => start("past", root.querySelector("#mk-paper").value);
    const rv = root.querySelector("#mk-review");
    if (rv) rv.onclick = () => results(S().mockLast);
    HUB.math(root);
  }

  function start(mode, unit) {
    const paper = buildPaper(mode, unit);
    S().mockSeen = S().mockSeen || {};
    for (const q of paper.qs) S().mockSeen[q.id] = (S().mockSeen[q.id] || 0) + 1;
    S().mockLive = { ...paper, picks: {}, marks: {}, visited: { 0: 1 }, times: {}, cur: 0, startedAt: Date.now(), endAt: Date.now() + paper.mins * 60000 };
    HUB.save();
    exam();
  }

  const attempted = (L, sec) => L.qs.filter((q, i) => q.sec === sec && L.picks[i] !== undefined).length;

  function bankTime() {
    const L = live();
    if (!L || !shownAt) return;
    L.times[L.cur] = (L.times[L.cur] || 0) + Math.round((Date.now() - shownAt) / 1000);
    shownAt = Date.now();
  }

  function go(i) {
    const L = live();
    if (i < 0 || i >= L.qs.length) return;
    bankTime();
    L.cur = i; L.visited[i] = 1;
    HUB.save(); drawExam();
    window.scrollTo(0, 0);
  }

  function choose(o) {
    const L = live(), i = L.cur, q = L.qs[i];
    const [, max] = L.parts[q.sec];
    let msg = "";
    if (L.picks[i] === o) delete L.picks[i];
    else if (L.picks[i] === undefined && attempted(L, q.sec) >= max) msg = `You have already answered ${max} questions in Part ${q.sec}. Clear one of them before answering this one.`;
    else L.picks[i] = o;
    HUB.save(); drawExam(msg);
  }

  function exam() {
    clearInterval(tick);
    if (Date.now() >= live().endAt) return submit();
    shownAt = Date.now();
    drawExam();
    tick = setInterval(() => {
      const L = live();
      if (!L) return clearInterval(tick);
      const left = Math.max(0, Math.round((L.endAt - Date.now()) / 1000));
      const el = root.querySelector("#mk-timer");
      if (el) { el.textContent = clock(left); el.classList.toggle("low", left < 300); }
      if (left <= 0) submit();
    }, 1000);
  }

  function drawExam(msg) {
    const L = live(), i = L.cur, q = L.qs[i];
    const left = Math.max(0, Math.round((L.endAt - Date.now()) / 1000));
    const cls = (k) => [L.picks[k] !== undefined ? "ans" : L.visited[k] ? "seen" : "", L.marks[k] ? "mark" : "", k === i ? "here" : ""].join(" ");
    root.innerHTML = `
      <div class="mk-bar">
        <span class="mk-timer ${left < 300 ? "low" : ""}" id="mk-timer">${clock(left)}</span>
        <span class="mk-counts">${Object.entries(L.parts).map(([s, [, max]]) => `Part ${s}: <b>${attempted(L, s)}</b> / ${max}`).join(" · ")}</span>
        <button class="btn good" id="mk-submit">Submit</button>
      </div>
      <div class="mk-confirm" id="mk-confirm" hidden></div>
      <div class="q">
        <div class="meta"><b>Question ${i + 1} of ${L.qs.length}</b> · Part ${q.sec} · ${marksText(q.sec)}</div>
        ${stem(q)}
        ${q.opts.map((o, k) => `<button class="mk-opt ${L.picks[i] === k ? "sel" : ""}" data-o="${k}" aria-pressed="${L.picks[i] === k}">${label(q, k, o)}</button>`).join("")}
        ${msg ? `<div class="hint">${msg}</div>` : ""}
      </div>
      <div class="walkctl">
        <button class="btn" id="mk-prev" ${i ? "" : "disabled"}>← Previous</button>
        <button class="btn warn" id="mk-mark">${L.marks[i] ? "Unmark" : "Mark for review"}</button>
        <button class="btn" id="mk-clear">Clear response</button>
        <button class="btn primary" id="mk-next" ${i < L.qs.length - 1 ? "" : "disabled"}>Next →</button>
      </div>
      ${Object.keys(L.parts).map((s) => `<h3>Part ${s}</h3><div class="mk-pal">${L.qs.map((x, k) => (x.sec === s ? `<button class="${cls(k)}" data-go="${k}" aria-label="Question ${k + 1}">${k + 1}</button>` : "")).join("")}</div>`).join("")}
      <p class="meta">Filled: answered · outlined: seen · orange ring: marked for review. Keys: 1–4 or A–D choose, ← → move, M mark.</p>`;
    HUB.math(root);
    root.querySelectorAll(".mk-opt").forEach((b) => (b.onclick = () => choose(+b.dataset.o)));
    root.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(+b.dataset.go)));
    root.querySelector("#mk-prev").onclick = () => go(i - 1);
    root.querySelector("#mk-next").onclick = () => go(i + 1);
    root.querySelector("#mk-mark").onclick = () => { L.marks[i] = !L.marks[i]; HUB.save(); drawExam(); };
    root.querySelector("#mk-clear").onclick = () => { delete L.picks[i]; HUB.save(); drawExam(); };
    root.querySelector("#mk-submit").onclick = () => {
      const box = root.querySelector("#mk-confirm");
      box.hidden = false;
      box.innerHTML = `<p>You have answered ${Object.keys(L.picks).length} questions and ${clock(Math.max(0, Math.round((L.endAt - Date.now()) / 1000)))} remains. Submit the paper?</p>
        <div class="walkctl"><button class="btn good" id="mk-yes">Submit and score</button><button class="btn" id="mk-no">Continue the test</button><button class="btn bad" id="mk-quit">Discard this attempt</button></div>`;
      box.querySelector("#mk-yes").onclick = submit;
      box.querySelector("#mk-no").onclick = () => (box.hidden = true);
      box.querySelector("#mk-quit").onclick = () => { delete S().mockLive; HUB.save(); home(); };
      window.scrollTo(0, 0);
    };
  }

  const correct = (q, p) => p === q.ans || (q.also || []).includes(p);

  function score(L) {
    const r = { score: 0, max: 0, right: 0, wrong: 0, lost: 0, bySec: {}, byMod: {} };
    for (const [s, [, max]] of Object.entries(L.parts)) { r.max += max * RULES[s].pos; r.bySec[s] = { score: 0, right: 0, wrong: 0 }; }
    L.qs.forEach((q, i) => {
      const p = L.picks[i], m = (r.byMod[q.mod] = r.byMod[q.mod] || { right: 0, wrong: 0, total: 0 });
      m.total++;
      if (p === undefined) return;
      const ok = correct(q, p), d = ok ? RULES[q.sec].pos : -RULES[q.sec].neg;
      r.score += d; r.bySec[q.sec].score += d;
      if (ok) { r.right++; m.right++; r.bySec[q.sec].right++; }
      else { r.wrong++; m.wrong++; r.lost += RULES[q.sec].neg; r.bySec[q.sec].wrong++; }
    });
    return r;
  }

  function submit() {
    const L = live();
    if (!L) return;
    bankTime(); shownAt = 0; clearInterval(tick);
    const r = score(L);
    const done = { ...L, result: r, date: HUB.today(), secs: Math.min(L.mins * 60, Math.round((Date.now() - L.startedAt) / 1000)), errors: {} };
    done.name = paperName(L);
    S().mockLast = done;
    S().mockHist = [...(S().mockHist || []), { date: done.date, name: done.name, score: +r.score.toFixed(3), max: r.max, right: r.right, wrong: r.wrong, secs: done.secs, byMod: r.byMod }].slice(-40);
    delete S().mockLive;
    HUB.save(); HUB.markActive();
    results(done);
    window.scrollTo(0, 0);
  }

  function results(d, filter = "all") {
    const r = d.result;
    const state = (i) => (d.picks[i] === undefined ? "skip" : correct(d.qs[i], d.picks[i]) ? "right" : "wrong");
    const show = d.qs.map((q, i) => i).filter((i) => filter === "all" || (filter === "marked" ? d.marks[i] : state(i) === filter));
    const file = (id) => ((window.LESSONS || []).find((l) => l.id === id) || {}).file;
    const KINDS = ["Concept gap", "Sign or algebra slip", "Misread question", "Time pressure", "Guess", "The printed key looks wrong"];
    root.innerHTML = `
      <h2>${d.name} · ${d.date}</h2>
      <div class="stats"><div><b>${r.score.toFixed(2)} / ${r.max}</b>score</div><div><b>${r.right}</b>correct</div><div><b>${r.wrong}</b>wrong</div><div><b>${r.lost.toFixed(2)}</b>lost to negative marking</div><div><b>${clock(d.secs)}</b>time used</div></div>
      <table><tr><th>Part</th><th>Score</th><th>Correct</th><th>Wrong</th></tr>${Object.entries(r.bySec).map(([s, x]) => `<tr><td>Part ${s}</td><td>${x.score.toFixed(2)} / ${d.parts[s][1] * RULES[s].pos}</td><td>${x.right}</td><td>${x.wrong}</td></tr>`).join("")}</table>
      <table><tr><th>Unit</th><th>Correct</th><th>Wrong</th><th>In paper</th></tr>${Object.entries(r.byMod).map(([m, x]) => `<tr><td>${modName(+m)}</td><td>${x.right}</td><td>${x.wrong}</td><td>${x.total}</td></tr>`).join("")}</table>
      <div class="walkctl">${[["all", "All"], ["wrong", "Wrong"], ["skip", "Not answered"], ["right", "Correct"], ["marked", "Marked"]].map(([k, t]) => `<button class="btn ${k === filter ? "primary" : ""}" data-f="${k}">${t}</button>`).join("")}<button class="btn" id="mk-home">Back to mock tests</button></div>
      ${show.map((i) => {
        const q = d.qs[i], st = state(i);
        const got = st === "skip" ? "not answered" : st === "right" ? `+${RULES[q.sec].pos}` : `−${RULES[q.sec].neg}`;
        return `<div class="q"><div class="meta"><b>Q${i + 1}</b> · Part ${q.sec} · ${modName(q.mod)} · ${q.topic} · ${got} · ${clock(d.times[i] || 0)}</div>${stem(q)}
          ${q.opts.map((o, k) => `<div class="mk-opt ${correct(q, k) ? "ok" : d.picks[i] === k ? "bad" : ""}">${label(q, k, o)}${d.picks[i] === k ? " <i>(your answer)</i>" : ""}</div>`).join("")}
          <details ${st === "wrong" ? "open" : ""}><summary>Solution</summary><div class="ans">${solution(q)}</div></details>
          ${st === "wrong" ? `<label class="meta">Type of mistake: <select class="btn" data-err="${i}"><option value="">choose…</option>${KINDS.map((k) => `<option ${d.errors[i] === k ? "selected" : ""}>${k}</option>`).join("")}</select></label>` : ""}
          ${file(q.lesson) ? `<div class="meta"><a href="${file(q.lesson)}">Open the related lesson</a></div>` : ""}</div>`;
      }).join("") || "<p>No questions in this group.</p>"}`;
    HUB.math(root);
    root.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => results(d, b.dataset.f)));
    root.querySelector("#mk-home").onclick = () => { home(); window.scrollTo(0, 0); };
    root.querySelectorAll("[data-err]").forEach((s) => (s.onchange = () => { d.errors[s.dataset.err] = s.value; HUB.save(); }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    root = document.getElementById("mock");
    if (!root) return;
    if (live()) exam(); else home();
    document.addEventListener("keydown", (e) => {
      const L = live();
      if (!L || e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea, select")) return;
      if (/^[1-4]$/.test(e.key)) choose(+e.key - 1);
      else if (/^[a-dA-D]$/.test(e.key)) choose("abcd".indexOf(e.key.toLowerCase()));
      else if (e.key === "ArrowRight") go(L.cur + 1);
      else if (e.key === "ArrowLeft") go(L.cur - 1);
      else if (e.key.toLowerCase() === "m") root.querySelector("#mk-mark").click();
    });
    window.addEventListener("beforeunload", () => { if (live()) { bankTime(); HUB.save(); } });
  });
})();
