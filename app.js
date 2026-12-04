/* Program Portfolio Dashboard. Vanilla JS, no dependencies.
   DATA comes from data.js (synthetic, seeded). */

const $ = (sel) => document.querySelector(sel);
const byId = Object.fromEntries(DATA.programs.map((p) => [p.id, p]));
const STATUS_LABEL = {
  on_track: "On track", at_risk: "At risk", off_track: "Off track",
};
const STATUS_RANK = { off_track: 0, at_risk: 1, on_track: 2 };

let statusFilter = "all";
let query = "";

/* ---------- KPIs ---------- */

function renderKpis() {
  const p = DATA.programs;
  const count = (s) => p.filter((x) => x.status === s).length;
  const engineers = p.reduce((sum, x) => sum + x.allocated, 0);
  const blocked = DATA.deps.filter((d) => d.status === "blocked").length;
  const highRisks = DATA.risks.filter(
    (r) => r.severity * r.likelihood >= 12 && r.status === "open"
  ).length;
  const over = p.filter((x) => x.allocated > x.capacity).length;

  $("#kpis").innerHTML = [
    kpi(p.length, "programs", ""),
    kpi(count("on_track"), "on track", "good"),
    kpi(count("at_risk"), "at risk", "warn"),
    kpi(count("off_track"), "off track", "bad"),
    kpi(engineers, "engineers allocated", ""),
    kpi(over, "programs over capacity", over ? "bad" : "good"),
    kpi(blocked, "blocked dependencies", blocked ? "bad" : "good"),
    kpi(highRisks, "high risks open", highRisks ? "warn" : "good"),
  ].join("");
}

function kpi(n, label, tone) {
  return `<div class="kpi ${tone}"><div class="n">${n}</div>
    <div class="l">${label}</div></div>`;
}

/* ---------- Charts ---------- */

function donutChart() {
  const order = ["on_track", "at_risk", "off_track"];
  const colors = { on_track: "#3fb57d", at_risk: "#e0a83a",
    off_track: "#e05c4f" };
  const total = DATA.programs.length;
  const C = 2 * Math.PI * 42;
  let offset = 0;
  const segs = order.map((s) => {
    const n = DATA.programs.filter((p) => p.status === s).length;
    const len = (n / total) * C;
    const seg = `<circle r="42" cx="60" cy="60" fill="none"
      stroke="${colors[s]}" stroke-width="15"
      stroke-dasharray="${len - 1.5} ${C - len + 1.5}"
      stroke-dashoffset="${-offset}" transform="rotate(-90 60 60)"/>`;
    offset += len;
    return seg;
  }).join("");
  const legend = order.map((s) => {
    const n = DATA.programs.filter((p) => p.status === s).length;
    return `<div><span class="sw" style="background:${colors[s]}"></span>
      <b>${n}</b> <span class="ln">${STATUS_LABEL[s].toLowerCase()}</span></div>`;
  }).join("");
  return `<div class="chart-card"><h3>Status mix</h3>
    <div class="donut-wrap">
      <svg class="donut" viewBox="0 0 120 120" role="img"
        aria-label="Program status mix">${segs}
        <text x="60" y="57" text-anchor="middle" class="donut-n">${total}</text>
        <text x="60" y="76" text-anchor="middle" class="donut-l">programs</text>
      </svg>
      <div class="legend">${legend}</div>
    </div></div>`;
}

function demandChart() {
  const list = [...DATA.initiatives].sort((a, b) => a.priority - b.priority)
    .slice(0, 5);
  const max = Math.max(...list.map((i) => i.demand));
  const rows = list.map((i) => {
    const gapped = i.funded < i.demand;
    return `<div class="mini-bar ${gapped ? "gapped" : ""}">
      <div class="lbl"><b>${i.name}</b>
        <span>${i.funded} of ${i.demand} funded</span></div>
      <div class="track">
        <div class="demand" style="width:${(i.demand / max) * 100}%"></div>
        <div class="funded" style="width:${(i.funded / max) * 100}%"></div>
      </div></div>`;
  }).join("");
  return `<div class="chart-card"><h3>Demand vs funded, top initiatives</h3>
    <div class="mini-bars">${rows}</div></div>`;
}

function trendChart() {
  const weeks = DATA.programs[0].health.length;
  const avgs = Array.from({ length: weeks }, (_, w) =>
    DATA.programs.reduce((s, p) => s + p.health[w], 0) / DATA.programs.length);
  const w = 260, h = 96, pad = 6;
  const x = (i) => pad + (i * (w - 2 * pad)) / (weeks - 1);
  const y = (v) => h - pad - ((v - 30) / 70) * (h - 2 * pad);
  const pts = avgs.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  const area = `${pts.join(" ")} ${x(weeks - 1)},${h - pad} ${x(0)},${h - pad}`;
  return `<div class="chart-card"><h3>Portfolio health, 8 weeks</h3>
    <svg class="trend" viewBox="0 0 ${w} ${h + 14}" role="img"
      aria-label="Average portfolio health trend">
      <polygon class="area" points="${area}"/>
      <polyline class="line" points="${pts.join(" ")}"/>
      <text class="tick" x="${pad}" y="${h + 11}">8 wks ago</text>
      <text class="tick" x="${w - pad}" y="${h + 11}"
        text-anchor="end">now: ${Math.round(avgs[weeks - 1])}</text>
    </svg></div>`;
}

function renderCharts() {
  $("#charts").innerHTML = donutChart() + demandChart() + trendChart();
}

/* ---------- Demand and tiger teams ---------- */

function renderDemand() {
  const rows = [...DATA.initiatives]
    .sort((a, b) => a.priority - b.priority)
    .map((i) => {
      const gap = i.demand - i.funded;
      const names = i.programs.map((p) => byId[p].name).join(", ");
      return `<div class="init-row">
        <div class="pri">${i.priority}</div>
        <div><div class="name">${i.name}</div>
          <div class="okr">${i.okr}</div>
          <div class="progs">programs: ${names}</div></div>
        <div class="bar-cell mini-bar ${gap > 0 ? "gapped" : ""}">
          <div class="track">
            <div class="demand" style="width:100%"></div>
            <div class="funded" style="width:${(i.funded / i.demand) * 100}%"></div>
          </div></div>
        <div class="nums">${i.funded} of ${i.demand} eng<br>
          <span class="gapchip ${gap > 0 ? "gap" : "full"}">
            ${gap > 0 ? `gap ${gap}` : "fully funded"}</span></div>
      </div>`;
    });
  $("#initiative-list").innerHTML = rows.join("");

  $("#tiger-list").innerHTML = DATA.tigerTeams.map((t) => `
    <div class="tiger"><h4>${t.name}
      <span class="size">&middot; ${t.size} engineers</span></h4>
      <p class="mission">${t.mission}</p>
      <p class="where">deployed to ${t.deployedTo} &middot;
        stands down ${t.until}</p>
    </div>`).join("");
}

/* ---------- Programs ---------- */

function sparkline(series) {
  const w = 120, h = 28;
  const pts = series
    .map((v, i) => `${(i * w / (series.length - 1)).toFixed(1)},
      ${(h - (v / 100) * h).toFixed(1)}`)
    .join(" ");
  return `<svg class="spark" width="${w}" height="${h}"
    viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <polyline points="${pts}" fill="none" stroke="currentColor"
      stroke-width="2" opacity="0.7"/></svg>`;
}

function renderPrograms() {
  const list = DATA.programs
    .filter((p) => statusFilter === "all" || p.status === statusFilter)
    .filter((p) => p.name.toLowerCase().includes(query))
    .sort((a, b) =>
      STATUS_RANK[a.status] - STATUS_RANK[b.status] ||
      a.name.localeCompare(b.name));

  $("#program-grid").innerHTML = list.map((p) => `
    <button class="card ${p.status}" data-id="${p.id}">
      <div class="row1"><h3>${p.name}</h3>
        <span class="badge ${p.status}">${STATUS_LABEL[p.status]}</span></div>
      <div class="meta">${p.phase} &middot; ${p.owner} &middot;
        ${p.allocated} eng</div>
      ${sparkline(p.health)}
      <div class="mile"><span>Next:</span> ${p.milestone}
        <span>by ${p.milestoneDue.slice(5).replace("-", "/")}</span></div>
    </button>`).join("") ||
    `<p class="viewnote">No programs match.</p>`;

  document.querySelectorAll(".card").forEach((el) =>
    el.addEventListener("click", () => openDrawer(el.dataset.id)));
}

/* ---------- Allocation ---------- */

function renderAllocation() {
  const maxCap = Math.max(
    ...DATA.programs.map((p) => Math.max(p.capacity, p.allocated)));
  const rows = [...DATA.programs]
    .sort((a, b) => (b.allocated - b.capacity) - (a.allocated - a.capacity))
    .map((p) => {
      const over = p.allocated > p.capacity;
      const fill = (p.allocated / maxCap) * 100;
      const cap = (p.capacity / maxCap) * 100;
      return `<div class="alloc-row ${over ? "over" : ""}">
        <span class="name">${p.name}</span>
        <div class="bar"><div class="fill" style="width:${fill}%"></div>
          <div class="cap" style="left:${cap}%"></div></div>
        <span class="nums">${p.allocated} of ${p.capacity}
          ${over ? "OVER" : ""}</span>
      </div>`;
    });
  $("#alloc-list").innerHTML = rows.join("");
}

/* ---------- Dependencies ---------- */

const DEP_RANK = { blocked: 0, at_risk: 1, ok: 2 };

function renderDeps() {
  const rows = [...DATA.deps]
    .sort((a, b) => DEP_RANK[a.status] - DEP_RANK[b.status])
    .map((d) => `<div class="dep-row ${d.status}">
      <div><div class="what">${byId[d.from].name} needs: ${d.what}</div>
        <div class="who">waiting on ${byId[d.to].name} &middot;
          ${STATUS_LABEL[d.status] || "OK"}</div></div>
      <span class="due">need by ${d.needBy.slice(5).replace("-", "/")}</span>
    </div>`);
  $("#dep-list").innerHTML = rows.join("");
}

/* ---------- Risks ---------- */

function scoreClass(r) {
  const s = r.severity * r.likelihood;
  return s >= 12 ? "hi" : s >= 6 ? "md" : "lo";
}

function renderRisks() {
  const cells = [];
  for (let sev = 5; sev >= 1; sev--) {
    const row = [`<th class="axis">${sev}</th>`];
    for (let lik = 1; lik <= 5; lik++) {
      const n = DATA.risks.filter(
        (r) => r.severity === sev && r.likelihood === lik).length;
      const heat = sev * lik >= 12 ? "rgba(224,92,79,0.35)"
        : sev * lik >= 6 ? "rgba(224,168,58,0.25)" : "rgba(63,181,125,0.15)";
      row.push(`<td style="background:${n ? heat : "transparent"}">
        ${n || ""}</td>`);
    }
    cells.push(`<tr>${row.join("")}</tr>`);
  }
  $("#risk-matrix").innerHTML = `<table>
    <tr><th></th><th class="axis" colspan="5">likelihood 1 to 5</th></tr>
    ${cells.join("")}</table>
    <p class="axis viewnote">rows: severity, top is worst</p>`;

  const rows = [...DATA.risks]
    .sort((a, b) => b.severity * b.likelihood - a.severity * a.likelihood)
    .map((r) => `<div class="risk-row">
      <div><div class="t">${r.title}</div>
        <div class="m">${byId[r.program].name} &middot; ${r.owner} &middot;
          ${r.status}</div></div>
      <span class="score ${scoreClass(r)}">${r.severity}&times;${r.likelihood}</span>
    </div>`);
  $("#risk-list").innerHTML = rows.join("");
}

/* ---------- Executive ---------- */

function renderExec() {
  const cards = [...DATA.initiatives]
    .sort((a, b) => a.priority - b.priority)
    .map((i) => {
      const gap = i.demand - i.funded;
      const invest = i.programs.reduce(
        (s, pid) => s + byId[pid].budgetK, 0);
      return `<div class="exec-card ${i.confidence}">
        <div class="row1"><h4>${i.priority}. ${i.name}</h4>
          <span class="badge ${i.confidence}">
            ${STATUS_LABEL[i.confidence]}</span></div>
        <div class="okr">${i.okr}</div>
        <div class="kr-bar"><div class="fill"
          style="width:${i.krProgress}%"></div></div>
        <div class="kr-line"><span>key result progress</span>
          <b>${i.krProgress}%</b></div>
        <div class="exec-meta">
          <span>epics ${i.epicsDone} of ${i.epicsTotal}</span>
          <span>${i.funded} of ${i.demand} eng${gap ? "" : " funded"}</span>
          <span>$${invest}K</span>
          ${gap ? `<span class="hot">gap ${gap} eng</span>` : ""}
          ${i.scopeChangePct ? `<span>scope +${i.scopeChangePct}%</span>` : ""}
        </div></div>`;
    });
  $("#exec-cards").innerHTML = cards.join("");

  const decisions = [];
  [...DATA.initiatives]
    .filter((i) => i.funded < i.demand)
    .sort((a, b) => a.priority - b.priority)
    .forEach((i) => decisions.push(["Funding",
      `${i.name} is short ${i.demand - i.funded} engineers against a ` +
      `priority ${i.priority} key result. Fund it, descope it, or move ` +
      `the date.`]));
  const over = DATA.programs.filter((p) => p.allocated > p.capacity);
  if (over.length) decisions.push(["Staffing",
    `${over.length} programs run over planned capacity. Approve the ` +
    `higher baseline or rebalance before it becomes attrition.`]);
  const blocked = DATA.deps.filter((d) => d.status === "blocked");
  if (blocked.length) decisions.push(["Escalation",
    `${blocked.length} cross-program dependencies are blocked. The ` +
    `oldest need-by date is ` +
    `${blocked.map((d) => d.needBy).sort()[0]}.`]);
  const hot = DATA.risks.filter(
    (r) => r.severity * r.likelihood >= 15 && r.status === "open");
  if (hot.length) decisions.push(["Risk",
    `${hot.length} risks sit at score 15 or higher. Accept each in ` +
    `writing or fund its mitigation.`]);
  $("#decision-list").innerHTML = decisions.slice(0, 5).map(
    ([kind, text]) => `<div class="decision">
      <span class="kind">${kind}</span>${text}</div>`).join("");
}

/* ---------- Runway ---------- */

const PIPE_STATE = { ready: "Ready", awaiting_funding: "Awaiting funding",
  awaiting_dependency: "Awaiting dependency" };

function monthLabel(ym) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1)
    .toLocaleString("en", { month: "short", year: "2-digit" })
    .replace(" ", " '");
}

function renderRunway() {
  const queue = [...DATA.pipeline].sort((a, b) => a.rank - b.rank);
  $("#runway-queue").innerHTML = queue.map((q) => `
    <div class="exec-card pipe-card">
      <div class="row1"><h4>${q.rank}. ${q.name}</h4>
        <span class="wsjf">${q.wsjf}</span></div>
      <div class="okr">supports ${q.sponsor} &middot;
        starts ${monthLabel(q.plannedStart)} &middot;
        about ${q.durationWks} weeks</div>
      <div class="rubric" title="WSJF: (value + time criticality + risk
        reduction) / job size">
        <span>value <b>${q.bv}</b></span>
        <span>urgency <b>${q.tc}</b></span>
        <span>risk red. <b>${q.rr}</b></span>
        <span>size <b>${q.size}</b></span>
      </div>
      <div class="exec-meta">
        <span class="statechip ${q.state}">${PIPE_STATE[q.state]}</span>
        ${Object.entries(q.teamNeeds).map(([t, lvl]) =>
          `<span>${t}: ${lvl}</span>`).join("")}
      </div></div>`).join("");

  const queueCols = queue.map((q) =>
    `<th>${q.name.split(" ")[0]}<span class="when">
      ${monthLabel(q.plannedStart)}</span></th>`).join("");
  const rows = DATA.supportTeams.map((team) => {
    const cells = queue.map((q) => {
      const lvl = q.teamNeeds[team];
      return `<td>${lvl ? `<span class="need ${lvl}">${lvl}</span>` : ""}</td>`;
    }).join("");
    return `<tr><td>${team}</td>${cells}</tr>`;
  }).join("");
  $("#team-grid").innerHTML =
    `<thead><tr><th>Team</th>${queueCols}</tr></thead>
     <tbody>${rows}</tbody>`;

  $("#upnext").innerHTML = queue.slice(0, 3).map((q) => `
    <div class="decision" style="border-left-color: var(--accent)">
      <span class="kind">rank ${q.rank} &middot; WSJF ${q.wsjf}</span>
      ${q.name}, starts ${monthLabel(q.plannedStart)},
      ${PIPE_STATE[q.state].toLowerCase()}</div>`).join("");
}

/* ---------- Delivery ---------- */

function renderDelivery() {
  const progs = [...DATA.programs].sort((a, b) => b.sayDo - a.sayDo);
  const sayDoRows = progs.map((p) => `<div class="hbar mini-bar">
    <div class="lbl"><b>${p.name}</b><span>${p.sayDo}%</span></div>
    <div class="track"><div class="funded" style="width:${p.sayDo}%;
      background:${p.sayDo >= 68 ? "var(--good)" : p.sayDo >= 44
        ? "var(--warn)" : "var(--bad)"}"></div></div></div>`);
  $("#del-saydo").innerHTML = `<div class="hbar-list">
    ${sayDoRows.join("")}</div>
    <p class="bench">Share of committed sprint work delivered. Published
    benchmarks put top-quartile teams above 68 percent and the bottom
    quartile below 44.</p>`;

  const weeks = 6;
  const totals = Array.from({ length: weeks }, (_, w) =>
    DATA.programs.reduce((s, p) => s + p.velocity[w], 0));
  const W = 420, H = 120, pad = 8;
  const min = Math.min(...totals), max = Math.max(...totals);
  const x = (i) => pad + (i * (W - 2 * pad)) / (weeks - 1);
  const y = (v) => H - pad - ((v - min * 0.9) /
    (max - min * 0.9)) * (H - 2 * pad);
  const pts = totals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  $("#del-velocity").innerHTML = `<svg class="trend"
    viewBox="0 0 ${W} ${H + 16}" role="img"
    aria-label="Portfolio velocity trend">
    <polygon class="area" points="${pts.join(" ")}
      ${x(weeks - 1)},${H - pad} ${x(0)},${H - pad}"/>
    <polyline class="line" points="${pts.join(" ")}"/>
    <text class="tick" x="${pad}" y="${H + 12}">6 sprints ago</text>
    <text class="tick" x="${W - pad}" y="${H + 12}" text-anchor="end">
      latest: ${totals[weeks - 1]} pts</text></svg>
    <p class="bench">Portfolio story points per sprint. The trend and its
    stability matter; the absolute number compares nothing.</p>`;

  const epicRows = [...DATA.initiatives]
    .sort((a, b) => a.priority - b.priority)
    .map((i) => {
      const pct = Math.round((i.epicsDone / i.epicsTotal) * 100);
      return `<div class="hbar mini-bar">
        <div class="lbl"><b>${i.name}</b>
          <span>${i.epicsDone} of ${i.epicsTotal} epics</span></div>
        <div class="track"><div class="demand" style="width:100%"></div>
          <div class="funded" style="width:${pct}%"></div></div></div>`;
    });
  $("#del-epics").innerHTML = `<div class="hbar-list">
    ${epicRows.join("")}</div>
    <p class="bench">Done epics under each initiative. Scope change since
    baseline shows on the Executive cards.</p>`;

  const worstLead = [...DATA.programs]
    .sort((a, b) => b.leadTimeDays - a.leadTimeDays).slice(0, 5);
  const worstDefects = [...DATA.programs]
    .sort((a, b) => b.escapedDefects - a.escapedDefects).slice(0, 5);
  $("#del-quality").innerHTML = `
    <div class="hbar-list">
      <div class="lbl"><b>Longest lead time, idea to live</b></div>
      ${worstLead.map((p) => `<div class="hbar mini-bar">
        <div class="lbl"><b>${p.name}</b><span>${p.leadTimeDays} days</span></div>
        <div class="track"><div class="funded"
          style="width:${(p.leadTimeDays / worstLead[0].leadTimeDays) * 100}%;
          background:var(--accent)"></div></div></div>`).join("")}
      <div class="lbl" style="margin-top:10px">
        <b>Escaped defects, last quarter</b></div>
      ${worstDefects.map((p) => `<div class="hbar mini-bar">
        <div class="lbl"><b>${p.name}</b><span>${p.escapedDefects}</span></div>
        <div class="track"><div class="funded"
          style="width:${worstDefects[0].escapedDefects ?
            (p.escapedDefects / worstDefects[0].escapedDefects) * 100 : 0}%;
          background:${p.escapedDefects >= 5 ? "var(--bad)" : "var(--warn)"}">
        </div></div></div>`).join("")}
    </div>`;
}

/* ---------- Operations ---------- */

const DAY = 86400000;
const days = (a, b) => Math.round((new Date(b) - new Date(a)) / DAY);
const STATUS_COLOR = { on_track: "#3fb57d", at_risk: "#e0a83a",
  off_track: "#e05c4f" };
const PALETTE = ["#5aa7e8", "#3fb57d", "#e0a83a", "#e05c4f", "#9b7fe8",
  "#4fc3c8", "#e884b5", "#8fa3b8"];

function finHealth() {
  const planned = DATA.programs.reduce((s, p) => s + p.budgetK, 0);
  const spent = DATA.programs.reduce((s, p) => s + p.spentK, 0);
  const util = Math.round((spent / planned) * 100);
  const money = (k) => "$" + (k / 1000).toFixed(2) + "M";
  const tone = util > 100 ? "bad" : util > 90 ? "warn" : "";
  $("#fin-health").innerHTML = `
    <div class="fin-row"><div class="l">Total planned budget</div>
      <div class="v">${money(planned)}</div>
      <div class="bar"><div class="fill" style="width:100%"></div></div></div>
    <div class="fin-row"><div class="l">Total actual spend</div>
      <div class="v">${money(spent)}</div>
      <div class="bar"><div class="fill"
        style="width:${Math.min(100, (spent / planned) * 100)}%"></div></div></div>
    <div class="fin-row ${tone}"><div class="l">Budget utilization</div>
      <div class="v">${util}%</div>
      <div class="bar"><div class="fill"
        style="width:${Math.min(100, util)}%"></div></div></div>`;
}

function gantt() {
  const progs = [...DATA.programs]
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  const min = Math.min(...progs.map((p) => +new Date(p.start)));
  const max = Math.max(...progs.map((p) => +new Date(p.end)));
  const W = 940, L = 76, R = 10, ROW = 17, TOP = 18;
  const H = TOP + progs.length * ROW + 8;
  const x = (t) => L + ((t - min) / (max - min)) * (W - L - R);
  let out = "";
  const tick = new Date(min);
  tick.setDate(1);
  for (let d = new Date(tick); +d <= max; d.setMonth(d.getMonth() + 1)) {
    const px = x(+d);
    if (px < L) continue;
    out += `<line x1="${px}" y1="${TOP - 4}" x2="${px}" y2="${H - 4}"
      stroke="var(--line)" stroke-width="1"/>
      <text class="svg-label" x="${px + 3}" y="${TOP - 8}">
      ${d.toLocaleString("en", { month: "short" })}</text>`;
  }
  progs.forEach((p, i) => {
    const y = TOP + i * ROW;
    out += `<text class="svg-name" x="0" y="${y + 10}">${p.name}</text>
      <rect x="${x(+new Date(p.start))}" y="${y + 2}"
        width="${Math.max(4, x(+new Date(p.end)) - x(+new Date(p.start)))}"
        height="10" rx="4" fill="${STATUS_COLOR[p.status]}" opacity="0.85">
        <title>${p.name}: ${p.start} to ${p.end}</title></rect>`;
  });
  const today = x(+new Date(DATA.asOf));
  out += `<line x1="${today}" y1="${TOP - 4}" x2="${today}" y2="${H - 4}"
    stroke="#e8edf3" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text class="svg-label" x="${today + 4}" y="${H - 6}">today</text>`;
  $("#ops-gantt").innerHTML =
    `<svg viewBox="0 0 ${W} ${H}" role="img"
      aria-label="Delivery timeline">${out}</svg>`;
}

function daysChart() {
  const progs = DATA.programs;
  const W = 460, H = 170, B = 26, L = 30;
  const max = Math.max(...progs.map((p) => days(p.start, p.end)));
  const bw = (W - L) / progs.length - 4;
  let out = "";
  [0, Math.round(max / 2), max].forEach((v) => {
    const y = H - B - (v / max) * (H - B - 12);
    out += `<text class="svg-label" x="0" y="${y + 3}">${v}</text>
      <line x1="${L - 4}" y1="${y}" x2="${W}" y2="${y}"
      stroke="var(--line)" stroke-width="0.5"/>`;
  });
  progs.forEach((p, i) => {
    const d = days(p.start, p.end);
    const h = (d / max) * (H - B - 12);
    const px = L + i * ((W - L) / progs.length);
    out += `<rect x="${px}" y="${H - B - h}" width="${bw}" height="${h}"
      rx="2.5" fill="${STATUS_COLOR[p.status]}" opacity="0.85">
      <title>${p.name}: ${d} days</title></rect>
      <text class="svg-label" x="${px + bw / 2}" y="${H - B + 11}"
        text-anchor="middle" transform="rotate(38 ${px + bw / 2} ${H - B + 11})"
        >${p.name.slice(0, 4)}</text>`;
  });
  $("#ops-days").innerHTML =
    `<svg viewBox="0 0 ${W} ${H}" role="img"
      aria-label="Days per program">${out}</svg>`;
}

function pie() {
  const sorted = [...DATA.programs].sort((a, b) => b.allocated - a.allocated);
  const top = sorted.slice(0, 7).map((p) => [p.name, p.allocated]);
  const rest = sorted.slice(7).reduce((s, p) => s + p.allocated, 0);
  if (rest) top.push(["Other", rest]);
  const total = top.reduce((s, [, v]) => s + v, 0);
  let angle = -Math.PI / 2, out = "";
  const arcs = top.map(([name, v], i) => {
    const a0 = angle, a1 = angle + (v / total) * 2 * Math.PI;
    angle = a1;
    const big = a1 - a0 > Math.PI ? 1 : 0;
    const p0 = [75 + 70 * Math.cos(a0), 75 + 70 * Math.sin(a0)];
    const p1 = [75 + 70 * Math.cos(a1), 75 + 70 * Math.sin(a1)];
    return `<path d="M75,75 L${p0[0].toFixed(1)},${p0[1].toFixed(1)}
      A70,70 0 ${big} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} Z"
      fill="${PALETTE[i % PALETTE.length]}" opacity="0.9"
      stroke="var(--panel)" stroke-width="1.5">
      <title>${name}: ${v} engineers</title></path>`;
  });
  const legend = top.map(([name, v], i) =>
    `<div><span class="sw" style="background:${PALETTE[i % PALETTE.length]}">
      </span><b>${v}</b> <span class="ln">${name}</span></div>`).join("");
  $("#ops-pie").innerHTML = `<div class="pie-wrap">
    <svg viewBox="0 0 150 150" role="img"
      aria-label="Engineers per program">${arcs.join("")}</svg>
    <div class="pie-legend legend">${legend}</div></div>`;
}

function finBars() {
  const progs = [...DATA.programs].sort((a, b) => b.budgetK - a.budgetK);
  const rows = progs.slice(0, 8).map((p) => {
    const over = p.spentK > p.budgetK;
    const w = Math.min(100, (p.spentK / p.budgetK) * 100);
    return `<div class="hbar mini-bar ${over ? "gapped" : ""}">
      <div class="lbl"><b>${p.name}</b>
        <span>${p.spentK} of ${p.budgetK}</span></div>
      <div class="track"><div class="demand" style="width:100%"></div>
        <div class="funded ${over ? "" : ""}"
          style="width:${w}%; background:${over ? "var(--bad)" : "var(--accent)"}">
        </div></div></div>`;
  });
  $("#ops-fin").innerHTML = `<div class="hbar-list">${rows.join("")}</div>`;
}

function riskBars() {
  const score = (id) => DATA.risks
    .filter((r) => r.program === id && r.status === "open")
    .reduce((s, r) => s + r.severity * r.likelihood, 0);
  const rows = DATA.programs
    .map((p) => [p.name, score(p.id)])
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1]);
  const max = Math.max(...rows.map(([, s]) => s));
  const total = rows.reduce((s, [, v]) => s + v, 0);
  const html = rows.map(([name, s]) => `<div class="hbar mini-bar">
    <div class="lbl"><b>${name}</b><span>${s}</span></div>
    <div class="track"><div class="funded"
      style="width:${(s / max) * 100}%;
      background:${s >= 15 ? "var(--bad)" : s >= 8 ? "var(--warn)" : "var(--good)"}">
    </div></div></div>`);
  $("#ops-risk").innerHTML = `<div class="hbar-list">${html.join("")}
    <div class="lbl" style="margin-top:4px"><b>Portfolio risk total</b>
      <span>${total}</span></div></div>`;
}

function actionBars() {
  const rows = [...DATA.programs]
    .sort((a, b) => (b.actionsOpen + b.actionsPending) -
      (a.actionsOpen + a.actionsPending))
    .slice(0, 8);
  const max = Math.max(...rows.map((p) => p.actionsOpen + p.actionsPending));
  const openTotal = DATA.programs.reduce((s, p) => s + p.actionsOpen, 0);
  const pendTotal = DATA.programs.reduce((s, p) => s + p.actionsPending, 0);
  const html = rows.map((p) => `<div class="hbar mini-bar">
    <div class="lbl"><b>${p.name}</b>
      <span>${p.actionsOpen} open, ${p.actionsPending} pending</span></div>
    <div class="track">
      <div class="demand" style="width:${((p.actionsOpen + p.actionsPending) / max) * 100}%;
        background:var(--warn); opacity:0.55"></div>
      <div class="funded" style="width:${(p.actionsOpen / max) * 100}%"></div>
    </div></div>`);
  $("#ops-actions").innerHTML = `<div class="hbar-list">${html.join("")}
    <div class="lbl" style="margin-top:4px">
      <b>Portfolio total</b><span>${openTotal} open, ${pendTotal} pending</span>
    </div></div>`;
}

function renderOps() {
  finHealth();
  gantt();
  daysChart();
  pie();
  finBars();
  riskBars();
  actionBars();
}

/* ---------- Data table ---------- */

let sortKey = "name", sortDir = 1;

function pctComplete(p) {
  const total = days(p.start, p.end);
  const done = days(p.start, DATA.asOf);
  return Math.max(2, Math.min(98, Math.round((done / total) * 100)));
}

const COLS = [
  ["name", "Program", false],
  ["status", "Status", false],
  ["owner", "Owner", false],
  ["phase", "Phase", false],
  ["start", "Start", false],
  ["end", "End", false],
  ["days", "Days", true],
  ["pct", "% done", true],
  ["allocated", "Eng", true],
  ["budgetK", "Budget $K", true],
  ["spentK", "Spent $K", true],
  ["remainK", "Remaining $K", true],
  ["risk", "Risk", true],
];

function tableRows() {
  return DATA.programs.map((p) => ({
    ...p,
    days: days(p.start, p.end),
    pct: pctComplete(p),
    remainK: p.budgetK - p.spentK,
    risk: DATA.risks.filter((r) => r.program === p.id && r.status === "open")
      .reduce((s, r) => s + r.severity * r.likelihood, 0),
  }));
}

function renderTable() {
  const rows = tableRows().sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    return (typeof av === "number" ? av - bv : String(av).localeCompare(bv))
      * sortDir;
  });
  const head = COLS.map(([k, label, num]) =>
    `<th class="${num ? "num" : ""} ${k === sortKey ? "sorted" : ""}"
      data-key="${k}">${label}</th>`).join("");
  const body = rows.map((p) => `<tr>
    <td><strong>${p.name}</strong></td>
    <td><span class="badge ${p.status}">${STATUS_LABEL[p.status]}</span></td>
    <td>${p.owner}</td><td>${p.phase}</td>
    <td>${p.start}</td><td>${p.end}</td>
    <td class="num">${p.days}</td><td class="num">${p.pct}%</td>
    <td class="num">${p.allocated}</td>
    <td class="num">${p.budgetK}</td>
    <td class="num ${p.spentK > p.budgetK ? "over" : ""}">${p.spentK}</td>
    <td class="num ${p.remainK < 0 ? "over" : ""}">${p.remainK}</td>
    <td class="num">${p.risk}</td></tr>`).join("");
  $("#data-table").innerHTML =
    `<thead><tr>${head}</tr></thead><tbody>${body}</tbody>`;
  document.querySelectorAll("#data-table th").forEach((th) =>
    th.addEventListener("click", () => {
      const k = th.dataset.key;
      sortDir = k === sortKey ? -sortDir : 1;
      sortKey = k;
      renderTable();
    }));
}

/* ---------- Drawer ---------- */

function openDrawer(id) {
  const p = byId[id];
  const deps = DATA.deps.filter((d) => d.from === id || d.to === id);
  const risks = DATA.risks.filter((r) => r.program === id);

  $("#drawer-title").textContent = p.name;
  $("#drawer-body").innerHTML = `
    <p class="meta">${STATUS_LABEL[p.status]} &middot; ${p.phase} &middot;
      owner ${p.owner} &middot; ${p.allocated} of ${p.capacity} engineers</p>
    <h4>Next milestone</h4>
    <ul><li>${p.milestone}, due ${p.milestoneDue}</li></ul>
    <h4>Dependencies</h4>
    <ul>${deps.map((d) => `<li>${d.from === id
      ? `needs <strong>${d.what}</strong> from ${byId[d.to].name}`
      : `${byId[d.from].name} is waiting on this program for
         <strong>${d.what}</strong>`}
      (${d.status}, by ${d.needBy})</li>`).join("") ||
      "<li>none</li>"}</ul>
    <h4>Open risks</h4>
    <ul>${risks.map((r) =>
      `<li>${r.title} (${r.severity}&times;${r.likelihood}, ${r.status})</li>`
    ).join("") || "<li>none</li>"}</ul>`;

  $("#drawer").classList.remove("hidden");
  $("#scrim").classList.remove("hidden");
}

function closeDrawer() {
  $("#drawer").classList.add("hidden");
  $("#scrim").classList.add("hidden");
}

/* ---------- Wiring ---------- */

$("#as-of").textContent = DATA.asOf;
renderKpis();
renderCharts();
renderExec();
renderRunway();
renderDelivery();
renderDemand();
renderPrograms();
renderOps();
renderTable();
renderAllocation();
renderDeps();
renderRisks();

document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", t === tab ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((v) =>
      v.classList.toggle("hidden", v.id !== `view-${tab.dataset.tab}`));
    closeDrawer();
  }));

document.querySelectorAll("#status-chips .chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    document.querySelectorAll("#status-chips .chip").forEach((c) =>
      c.classList.toggle("active", c === chip));
    statusFilter = chip.dataset.status;
    renderPrograms();
  }));

$("#search").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  renderPrograms();
});

$("#drawer-close").addEventListener("click", closeDrawer);
$("#scrim").addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});
