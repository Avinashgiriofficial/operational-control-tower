/* ==========================================================================
   Operational Atlas — Monochrome Editorial Interactive App
   100% Data-Driven from window.CONTROL_TOWER_DATA (zero company names)
   Includes built-in Anonymized Interactive Preview Simulator in Case Drawer
   ========================================================================== */

(function () {
  const DATA = window.CONTROL_TOWER_DATA;
  if (!DATA || !Array.isArray(DATA.systems)) {
    console.error("Control Tower data missing.");
    return;
  }

  const { meta, systems } = DATA;

  const state = {
    query: "",
    category: "All",
    host: "All",
    view: "grid",
    drawerId: null,
    drawerTab: "problem",
    lastFocused: null,
    simResolved: false,
  };

  let topologyController = null;
  let drawerIsoController = null;

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[m]));
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  // Quick editorial circular-ring preloader (auto-completes in ~950ms)
  function initPreloader() {
    const loader = document.getElementById("preloader");
    const pctEl = document.getElementById("preloader-pct");
    const arcEl = document.getElementById("preloader-arc");
    const skipBtn = document.getElementById("preloader-skip");
    if (!loader) return;

    const circumference = 678.58;
    let dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      loader.classList.add("done");
    }

    skipBtn.addEventListener("click", dismiss);

    const start = performance.now();
    const duration = 900;
    function tick(now) {
      if (dismissed) return;
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      pctEl.textContent = `${Math.round(eased * 100)}%`;
      arcEl.style.strokeDashoffset = String(circumference * (1 - eased));
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(dismiss, 180);
      }
    }
    requestAnimationFrame(tick);
  }

  function getClusters() {
    const map = new Map();
    systems.forEach((s) => {
      if (!map.has(s.category)) {
        map.set(s.category, {
          category: s.category,
          shortLabel: s.category.split("&")[0].trim(),
          accentToken: s.accentToken || "cyan",
          count: 0,
        });
      }
      map.get(s.category).count += 1;
    });
    return Array.from(map.values());
  }

  function getHosts() {
    const map = new Map();
    systems.forEach((s) => {
      const h = s.host || "Other";
      map.set(h, (map.get(h) || 0) + 1);
    });
    return Array.from(map.entries()).map(([host, count]) => ({ host, count }));
  }

  function getFilteredSystems() {
    const q = state.query.trim().toLowerCase();
    return systems.filter((s) => {
      if (state.category !== "All" && s.category !== state.category) return false;
      if (state.host !== "All" && (s.host || "Other") !== state.host) return false;
      if (!q) return true;
      const hay = [
        s.name, s.systemTitle, s.category, s.host,
        s.problem.summary, s.resolution.summary,
        ...s.problem.signals, ...s.stack,
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
  }

  function hydrateMeta() {
    document.getElementById("live-counter-text").textContent = `(${systems.length})`;
    document.getElementById("footer-owner-name").textContent = "Operational Atlas";
    document.getElementById("footer-owner-role").textContent = meta.owner.role;
    document.getElementById("footer-count-note").textContent = `${systems.length} anonymized systems · zero brand leaks`;

    const socialRow = document.getElementById("footer-social-links");
    socialRow.innerHTML = meta.owner.links
      .map((l) => `<a href="${esc(l.href)}" class="btn btn-outline btn-sm">${esc(l.label)}</a>`)
      .join("");

    const ticker = document.getElementById("tech-ticker-track");
    const items = meta.techTicker.map((t) => `<span class="ticker-item">${esc(t)}</span>`).join("");
    ticker.innerHTML = items + items;

    const clusters = getClusters();
    const hosts = getHosts();
    const totalSignals = systems.reduce((acc, s) => acc + s.problem.signals.length, 0);
    const strip = [
      { v: pad2(systems.length), l: "Anonymized Systems" },
      { v: pad2(clusters.length), l: "Problem Clusters" },
      { v: String(totalSignals), l: "Friction Signals Mapped" },
      { v: pad2(hosts.length), l: "Runtime Targets" },
    ];
    document.getElementById("telemetry-strip").innerHTML = strip
      .map((s) => `<div class="index-slot"><div class="index-num">${s.v}</div><div class="index-lbl">${esc(s.l)}</div></div>`)
      .join("");

    document.getElementById("methodology-grid").innerHTML = meta.methodology
      .map(
        (m) => `
        <article class="stage-card">
          <div class="stage-node">(${esc(m.stage)})</div>
          <h3>${esc(m.title)}</h3>
          <p class="stage-sub">${esc(m.subtitle)}</p>
          <p class="stage-detail">${esc(m.detail)}</p>
          <ul class="stage-outputs">
            ${m.outputs.map((o) => `<li>→ ${esc(o)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderFilters() {
    const clusters = getClusters();
    const hosts = getHosts();

    const legend = document.getElementById("cluster-legend");
    legend.innerHTML = clusters
      .map(
        (c) => `
        <button type="button" class="legend-btn ${state.category === c.category ? "active" : ""}" data-category="${esc(c.category)}">
          <span class="legend-dot"></span>
          <span>${esc(c.shortLabel)} (${c.count})</span>
        </button>`
      )
      .join("");
    legend.querySelectorAll(".legend-btn").forEach((b) =>
      b.addEventListener("click", () => selectCategoryFromTopology(b.dataset.category))
    );

    const catRow = document.getElementById("category-pills");
    catRow.innerHTML = [
      `<button type="button" class="filter-pill ${state.category === "All" ? "active" : ""}" data-cat="All">All <span class="count">${systems.length}</span></button>`,
      ...clusters.map(
        (c) => `<button type="button" class="filter-pill ${state.category === c.category ? "active" : ""}" data-cat="${esc(c.category)}">${esc(c.shortLabel)} <span class="count">${c.count}</span></button>`
      ),
    ].join("");
    catRow.querySelectorAll(".filter-pill").forEach((b) =>
      b.addEventListener("click", () => { state.category = b.dataset.cat; syncUI(); })
    );

    const hostRow = document.getElementById("host-pills");
    hostRow.innerHTML = [
      `<button type="button" class="filter-pill ${state.host === "All" ? "active" : ""}" data-host="All">All <span class="count">${systems.length}</span></button>`,
      ...hosts.map(
        (h) => `<button type="button" class="filter-pill ${state.host === h.host ? "active" : ""}" data-host="${esc(h.host)}">${esc(h.host)} <span class="count">${h.count}</span></button>`
      ),
    ].join("");
    hostRow.querySelectorAll(".filter-pill").forEach((b) =>
      b.addEventListener("click", () => { state.host = b.dataset.host; syncUI(); })
    );
  }

  function selectCategoryFromTopology(cat) {
    state.category = state.category === cat ? "All" : cat;
    syncUI();
    document.getElementById("systems").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderResults() {
    const filtered = getFilteredSystems();
    const grid = document.getElementById("cards-grid");
    const matrixShell = document.getElementById("matrix-shell");
    const emptyState = document.getElementById("empty-state");
    document.getElementById("results-summary").textContent = `${filtered.length} / ${systems.length} systems`;

    if (filtered.length === 0) {
      grid.hidden = true;
      matrixShell.hidden = true;
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.hidden = state.view !== "grid";
    matrixShell.hidden = state.view !== "matrix";

    grid.innerHTML = filtered
      .map((s) => {
        const globalIdx = systems.findIndex((x) => x.id === s.id) + 1;
        return `
        <button type="button" class="sys-card" data-id="${esc(s.id)}">
          <div class="card-head">
            <span class="card-index">(${pad2(globalIdx)})</span>
            <span class="card-cat-tag">${esc(s.category.split("&")[0].trim())}</span>
          </div>
          <p class="card-domain">${esc(s.name)}</p>
          <h3 class="card-title">${esc(s.systemTitle)}</h3>
          <p class="card-problem">${esc(s.problem.summary)}</p>
          <p class="card-resolution">${esc(s.resolution.summary)}</p>
          <div class="stack-row">
            ${s.stack.slice(0, 3).map((st) => `<span class="stack-tag">${esc(st)}</span>`).join("")}
            ${s.stack.length > 3 ? `<span class="stack-tag">+${s.stack.length - 3}</span>` : ""}
          </div>
          <div class="card-footer">
            <span class="card-host">${esc(s.host || "Prototype")}</span>
            <span class="card-cta">See Case ↗</span>
          </div>
        </button>`;
      })
      .join("");

    grid.querySelectorAll(".sys-card").forEach((c) =>
      c.addEventListener("click", () => openDrawer(c.dataset.id, c))
    );

    const tbody = document.getElementById("matrix-tbody");
    tbody.innerHTML = filtered
      .map((s) => {
        const globalIdx = systems.findIndex((x) => x.id === s.id) + 1;
        return `
        <tr data-id="${esc(s.id)}">
          <td class="mono" style="color:var(--ink)">(${pad2(globalIdx)})</td>
          <td>
            <div class="matrix-title">${esc(s.systemTitle)}</div>
            <div class="mono muted-ink" style="font-size:10px">${esc(s.name)}</div>
          </td>
          <td class="mono" style="font-size:10px;white-space:nowrap">${esc(s.category.split("&")[0].trim())}</td>
          <td class="matrix-problem">${esc(s.problem.summary)}</td>
          <td class="matrix-resolution">${esc(s.resolution.summary)}</td>
          <td><div class="stack-row">${s.stack.slice(0, 2).map((st) => `<span class="stack-tag">${esc(st)}</span>`).join("")}</div></td>
          <td class="col-action"><span class="mono" style="color:var(--ink)">Open ↗</span></td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll("tr").forEach((tr) =>
      tr.addEventListener("click", () => openDrawer(tr.dataset.id, tr))
    );
  }

  function syncUI() {
    renderFilters();
    renderResults();
    if (topologyController) topologyController.setActiveCategory(state.category);
  }

  function initOverviewArchitecture() {
    const host = document.getElementById("overview-isometric-host");
    const panel = document.getElementById("overview-arch-details");
    const explodeBtn = document.getElementById("overview-explode-btn");

    const refArch = {
      ingestion: ["CSV / API exports", "Webhook events", "Uploaded PDFs & photos"],
      rulesEngine: ["SLA countdown clocks", "Variance & stall checks", "Risk-tier scoring"],
      aiLayer: ["Vision OCR & parsing", "Issue clustering", "Drafted replies & briefs"],
      actionLayer: ["Escalation queues", "Buyer check flows", "Audit-ready exports"],
    };

    const controller = window.createIsometricInspector(host, refArch, {
      initialSelected: 1,
      initialExploded: true,
      onSelectLayer(layer, items, idx) {
        panel.innerHTML = `
          <div>
            <span class="mono" style="color:rgba(255,255,255,0.48)">LAYER INSPECTOR</span>
            <h3 style="margin:6px 0 4px;font-size:20px;font-weight:600;letter-spacing:-0.025em">Select any plane to inspect</h3>
            <p style="margin:0;font-size:13px;color:rgba(255,255,255,0.62)">All ${systems.length} anonymized cases follow this exact four-layer separation.</p>
          </div>
          <div class="layer-selector-list">
            ${window.LAYER_META.map(
              (l, i) => `
              <button type="button" class="layer-row-btn ${i === idx ? "active" : ""}" data-idx="${i}">
                <div class="layer-row-title">${l.num} · ${esc(l.title)}</div>
                <div class="layer-row-desc">${esc(l.desc)}</div>
                <div class="stack-row" style="margin-top:8px">
                  ${(refArch[l.key] || []).map((item) => `<span class="stack-tag">${esc(item)}</span>`).join("")}
                </div>
              </button>`
            ).join("")}
          </div>
        `;
        panel.querySelectorAll(".layer-row-btn").forEach((b) =>
          b.addEventListener("click", () => controller.setSelected(Number(b.dataset.idx)))
        );
      },
    });

    explodeBtn.addEventListener("click", () => {
      const exp = controller.toggleExplode();
      explodeBtn.textContent = exp ? "Collapse Stack" : "Explode Layers";
    });
  }

  // =========================================================================
  // Drawer + Built-in Anonymized Interactive Preview Simulator
  // =========================================================================
  const drawer = document.getElementById("inspector-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerBody = document.getElementById("drawer-body");

  function openDrawer(id, triggerEl) {
    const rec = systems.find((s) => s.id === id);
    if (!rec) return;

    state.drawerId = id;
    state.drawerTab = "problem";
    state.simResolved = false;
    state.lastFocused = triggerEl || document.activeElement;

    const idx = systems.findIndex((x) => x.id === id) + 1;
    document.getElementById("drawer-index-label").textContent = `(${pad2(idx)})`;
    document.getElementById("drawer-cat-pill").textContent = rec.category.split("&")[0].trim();
    document.getElementById("drawer-host-label").textContent = rec.host || "Prototype";
    document.getElementById("drawer-title").textContent = rec.systemTitle;
    document.getElementById("drawer-domain").textContent = rec.name;
    document.getElementById("drawer-footer-stack").innerHTML = rec.stack
      .map((st) => `<span class="stack-tag">${esc(st)}</span>`)
      .join("");

    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
      drawer.classList.add("open");
      setDrawerTab("problem");
      document.getElementById("drawer-close-btn").focus();
    });
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!state.drawerId) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    if (drawerIsoController) { drawerIsoController.destroy(); drawerIsoController = null; }
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (state.lastFocused && typeof state.lastFocused.focus === "function") state.lastFocused.focus();
      state.drawerId = null;
    }, 260);
  }

  function moveTabIndicator(btn) {
    const ind = document.getElementById("drawer-tab-indicator");
    ind.style.width = `${btn.offsetWidth}px`;
    ind.style.transform = `translateX(${btn.offsetLeft - 16}px)`;
  }

  function buildSyntheticRows(rec) {
    const prefix = rec.category.startsWith("Logistics") ? "LANE"
      : rec.category.startsWith("Commerce") ? "ORD"
      : "CASE";
    return rec.problem.signals.slice(0, 3).map((sig, i) => {
      const id = `${prefix}-${1042 + i * 17}`;
      const shortSig = sig.length > 44 ? sig.slice(0, 42) + "…" : sig;
      const beforeStatus = i === 0 ? "flagged" : i === 1 ? "review" : "flagged";
      const beforeLabel = i === 0 ? "Flagged" : i === 1 ? "Aging" : "Blocked";
      const afterLabel = i === 2 ? "Routed" : "Resolved";
      return {
        id,
        signal: shortSig,
        statusClass: state.simResolved ? "resolved" : beforeStatus,
        statusLabel: state.simResolved ? afterLabel : beforeLabel,
        sla: state.simResolved ? "Closed" : `${(i + 1) * 4}h left`,
      };
    });
  }

  function renderPreviewTab(rec) {
    const rows = buildSyntheticRows(rec);
    const flaggedCount = rows.filter((r) => r.statusClass !== "resolved").length;
    const resolvedCount = rows.filter((r) => r.statusClass === "resolved").length;

    drawerBody.innerHTML = `
      <div class="drawer-panel">
        <div class="info-block" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <span class="mono" style="color:var(--ink)">ANONYMIZED INTERACTIVE PREVIEW · SYNTHETIC DATA ONLY</span>
          <button type="button" class="btn ${state.simResolved ? "btn-outline" : "btn-dark"} btn-sm" id="sim-toggle-btn">
            ${state.simResolved ? "Reset Queue" : "Run Automated Triage →"}
          </button>
        </div>

        <div class="sim-frame">
          <div class="sim-topbar">
            <div style="display:flex;align-items:center">
              <span class="sim-dots"><span></span><span></span><span></span></span>
              <span class="mono" style="color:#FFFFFF">${esc(rec.name)} // WORKBENCH</span>
            </div>
            <span class="mono" style="color:rgba(255,255,255,0.55)">NO BRAND URL EXPOSED</span>
          </div>

          <div class="sim-body">
            <div class="sim-kpis">
              <div class="sim-kpi">
                <div class="mono muted-ink" style="font-size:9.5px">Queue Items</div>
                <div class="sim-kpi-val">${rows.length}</div>
              </div>
              <div class="sim-kpi">
                <div class="mono muted-ink" style="font-size:9.5px">Open Friction</div>
                <div class="sim-kpi-val" style="color:${flaggedCount > 0 ? "var(--err-ink)" : "var(--ok-ink)"}">${flaggedCount}</div>
              </div>
              <div class="sim-kpi">
                <div class="mono muted-ink" style="font-size:9.5px">Triaged / Closed</div>
                <div class="sim-kpi-val" style="color:var(--ok-ink)">${resolvedCount}</div>
              </div>
            </div>

            <div class="table-wrap">
              <table class="sim-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Simulated Signal</th>
                    <th>SLA Clock</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r) => `
                    <tr>
                      <td>${esc(r.id)}</td>
                      <td style="font-family:var(--font-sans);color:var(--ink-body)">${esc(r.signal)}</td>
                      <td>${esc(r.sla)}</td>
                      <td><span class="sim-badge ${r.statusClass}">${esc(r.statusLabel)}</span></td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>

            <div class="flow-strip">
              <div class="flow-node"><strong>01 Ingest</strong>${esc(rec.architecture.ingestion[0] || "Raw signals")}</div>
              <div class="flow-node"><strong>02 Rules</strong>${esc(rec.architecture.rulesEngine[0] || "SLA logic")}</div>
              <div class="flow-node"><strong>03 AI Assist</strong>${esc(rec.architecture.aiLayer[0] || "Summary draft")}</div>
              <div class="flow-node"><strong>04 Action</strong>${esc(rec.architecture.actionLayer[0] || "Escalation")}</div>
            </div>
          </div>
        </div>

        <p style="margin:0;font-size:12.5px;color:var(--ink-muted)">
          External prototype links are intentionally withheld so company names, logos, and client branding stay private. Full walkthroughs are available on request.
        </p>
      </div>
    `;

    document.getElementById("sim-toggle-btn").addEventListener("click", () => {
      state.simResolved = !state.simResolved;
      renderPreviewTab(rec);
    });
  }

  function setDrawerTab(tabName) {
    state.drawerTab = tabName;
    const rec = systems.find((s) => s.id === state.drawerId);
    if (!rec) return;

    if (drawerIsoController) { drawerIsoController.destroy(); drawerIsoController = null; }

    drawer.querySelectorAll(".drawer-tab").forEach((btn) => {
      const act = btn.dataset.tab === tabName;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
      if (act) moveTabIndicator(btn);
    });

    if (tabName === "problem") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          <div class="info-block err">
            <h3 class="block-heading">Core Bottleneck</h3>
            <p style="margin:0;font-size:14.5px;color:var(--ink)">${esc(rec.problem.summary)}</p>
          </div>
          <div class="info-block">
            <h3 class="block-heading">Observed Friction Signals</h3>
            <ul class="signal-list">
              ${rec.problem.signals.map((sig) => `<li>${esc(sig)}</li>`).join("")}
            </ul>
          </div>
          <div class="info-block ok">
            <h3 class="block-heading">Repeatable Resolution</h3>
            <p style="margin:0;font-size:14px;color:var(--ink)">${esc(rec.resolution.summary)}</p>
          </div>
          <div class="metric-pair">
            <div class="metric-box">
              <div class="mono muted-ink" style="font-size:10px">Impact Metric</div>
              <div class="metric-box-val">${esc(rec.problem.impactLabel)}</div>
            </div>
            <div class="metric-box">
              <div class="mono muted-ink" style="font-size:10px">Outcome Status</div>
              <div class="metric-box-val">${esc(rec.resolution.outcomeLabel)}</div>
            </div>
          </div>
        </div>
      `;
    } else if (tabName === "steps") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          <div class="exec-steps">
            ${rec.steps
              .map(
                (st) => `
              <div class="exec-step">
                <span class="exec-step-num">${esc(st.phase)}</span>
                <div>
                  <h4>${esc(st.title)}</h4>
                  <p>${esc(st.detail)}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (tabName === "architecture") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          <div class="info-block dark-box" style="padding:16px">
            <div class="arch-stage-top mono" style="margin-bottom:8px">
              <span>4-Layer Pipeline</span>
              <button type="button" class="btn btn-light btn-sm" id="drawer-explode-btn" style="min-height:28px;font-size:11px;padding:0 11px">Collapse</button>
            </div>
            <div id="drawer-iso-host" class="iso-host" style="min-height:260px"></div>
            <div class="mono" style="text-align:center;color:rgba(255,255,255,0.45);font-size:10px">drag to rotate · click any plane</div>
          </div>
          <div id="drawer-layer-detail" class="info-block"></div>
        </div>
      `;

      const isoHost = document.getElementById("drawer-iso-host");
      const layerDetail = document.getElementById("drawer-layer-detail");
      const explodeBtn = document.getElementById("drawer-explode-btn");

      drawerIsoController = window.createIsometricInspector(isoHost, rec.architecture, {
        initialSelected: 0,
        initialExploded: true,
        onSelectLayer(layer, items) {
          layerDetail.innerHTML = `
            <h3 class="block-heading" style="color:var(--ink)">${layer.num} · ${esc(layer.title)}</h3>
            <p style="margin:0 0 10px;font-size:13px;color:var(--ink-body)">${esc(layer.desc)}</p>
            <div class="stack-row">
              ${items.map((it) => `<span class="stack-tag">${esc(it)}</span>`).join("")}
            </div>
          `;
        },
      });

      explodeBtn.addEventListener("click", () => {
        const exp = drawerIsoController.toggleExplode();
        explodeBtn.textContent = exp ? "Collapse" : "Explode";
      });
    } else if (tabName === "preview") {
      renderPreviewTab(rec);
    }
  }

  function stepDrawer(delta) {
    const filtered = getFilteredSystems();
    if (!filtered.length) return;
    const idx = filtered.findIndex((s) => s.id === state.drawerId);
    openDrawer(filtered[(idx + delta + filtered.length) % filtered.length].id, state.lastFocused);
  }

  function initScrollProgress() {
    const progress = document.getElementById("timeline-progress");
    const grid = document.getElementById("methodology-grid");
    if (!progress || !grid) return;
    function update() {
      const rect = grid.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (rect.height + vh * 0.25)));
      progress.style.width = `${(pct * 100).toFixed(1)}%`;
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function bindEvents() {
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");

    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      searchClear.hidden = !state.query;
      renderResults();
    });

    searchClear.addEventListener("click", () => {
      state.query = "";
      searchInput.value = "";
      searchClear.hidden = true;
      renderResults();
      searchInput.focus();
    });

    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        document.querySelectorAll(".view-btn").forEach((b) => {
          const act = b.dataset.view === state.view;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        renderResults();
      });
    });

    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.query = "";
      state.category = "All";
      state.host = "All";
      searchInput.value = "";
      searchClear.hidden = true;
      syncUI();
    });

    document.getElementById("drawer-close-btn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll(".drawer-tab").forEach((btn) =>
      btn.addEventListener("click", () => setDrawerTab(btn.dataset.tab))
    );
    document.getElementById("drawer-prev-btn").addEventListener("click", () => stepDrawer(-1));
    document.getElementById("drawer-next-btn").addEventListener("click", () => stepDrawer(1));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.drawerId) closeDrawer();
    });

    document.getElementById("copy-email-btn").addEventListener("click", async () => {
      const label = document.getElementById("copy-email-label");
      try {
        await navigator.clipboard.writeText(meta.owner.email);
        label.textContent = "Email Copied";
      } catch {
        label.textContent = meta.owner.email;
      }
      setTimeout(() => { label.textContent = "Copy Email"; }, 2200);
    });

    window.addEventListener("resize", () => {
      if (state.drawerId) {
        const activeBtn = drawer.querySelector(".drawer-tab.active");
        if (activeBtn) moveTabIndicator(activeBtn);
      }
    });
  }

  function boot() {
    initPreloader();
    hydrateMeta();
    syncUI();
    bindEvents();
    initOverviewArchitecture();
    initScrollProgress();

    const host = document.getElementById("topology-canvas-host");
    const clusters = getClusters();
    setTimeout(() => {
      topologyController = window.initTopology3D(host, clusters, selectCategoryFromTopology);
      topologyController.setActiveCategory(state.category);
    }, 60);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
