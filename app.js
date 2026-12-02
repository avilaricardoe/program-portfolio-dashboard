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
renderDemand();
renderPrograms();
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
