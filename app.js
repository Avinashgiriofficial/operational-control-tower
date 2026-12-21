/* ==========================================================================
   Operational Control Tower — Main Interactive App
   100% Data-Driven from window.CONTROL_TOWER_DATA (src/data/prototypes.js)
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
  };

  let topologyController = null;
  let drawerIsoController = null;

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[m]));
  }

  function accentHex(token) {
    if (token === "emerald") return "#34D399";
    if (token === "amber") return "#FBBF24";
    return "#38BDF8";
  }

  // Derive clusters dynamically from records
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
      const haystack = [
        s.name,
        s.systemTitle,
        s.category,
        s.host,
        s.problem.summary,
        s.resolution.summary,
        ...s.problem.signals,
        ...s.stack,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }

  // =========================================================================
  // Hydrate Static Meta Copy & Telemetry Strip
  // =========================================================================
  function hydrateMeta() {
    document.getElementById("brand-monogram").textContent = meta.monogram;
    document.getElementById("brand-name").textContent = meta.brandName;
    document.getElementById("hero-badge").querySelector("span:last-child").textContent = meta.hero.badge;
    document.getElementById("hero-headline").textContent = meta.hero.headline;
    document.getElementById("hero-subheadline").textContent = meta.hero.subheadline;
    document.getElementById("hero-primary-cta").textContent = meta.hero.primaryCta;
    document.getElementById("hero-secondary-cta").textContent = meta.hero.secondaryCta;

    document.getElementById("live-counter-text").textContent = `${systems.length} Anonymized Systems`;
    document.getElementById("footer-owner-name").textContent = meta.owner.name;
    document.getElementById("footer-owner-role").textContent = meta.owner.role;
    document.getElementById("footer-count-note").textContent = `${systems.length} Systems · Data-driven schema`;

    // Social links
    const socialRow = document.getElementById("footer-social-links");
    socialRow.innerHTML = meta.owner.links
      .map(
        (lnk) =>
          `<a href="${esc(lnk.href)}" class="btn btn-secondary btn-sm">${esc(lnk.label)}</a>`
      )
      .join("");

    // Tech stack ticker (duplicated for seamless loop)
    const tickerTrack = document.getElementById("tech-ticker-track");
    const items = meta.techTicker.map((t) => `<span class="ticker-item">${esc(t)}</span>`).join("");
    tickerTrack.innerHTML = items + items;

    // 4-slot telemetry strip (100% derived from data)
    const clusters = getClusters();
    const hosts = getHosts();
    const totalSignals = systems.reduce((acc, s) => acc + s.problem.signals.length, 0);
    const slots = [
      { value: systems.length, label: "Systems Mapped", color: "var(--accent-cyan)" },
      { value: clusters.length, label: "Problem Clusters", color: "var(--accent-emerald)" },
      { value: totalSignals, label: "Bottleneck Signals", color: "var(--signal-coral)" },
      { value: hosts.length, label: "Runtime Targets", color: "var(--accent-amber)" },
    ];
    document.getElementById("telemetry-strip").innerHTML = slots
      .map(
        (s) => `
        <div class="telemetry-slot">
          <div class="telemetry-value" style="color:${s.color}">${s.value}</div>
          <div class="telemetry-label">${esc(s.label)}</div>
        </div>`
      )
      .join("");

    // Methodology Timeline
    document.getElementById("methodology-grid").innerHTML = meta.methodology
      .map(
        (m) => `
        <article class="stage-card glass-card">
          <span class="stage-node">${esc(m.stage)}</span>
          <h3>${esc(m.title)}</h3>
          <p class="stage-sub">${esc(m.subtitle)}</p>
          <p class="stage-detail">${esc(m.detail)}</p>
          <ul class="stage-outputs">
            ${m.outputs.map((o) => `<li>${esc(o)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // =========================================================================
  // Filter Pills & Cluster Legend
  // =========================================================================
  function renderFilters() {
    const clusters = getClusters();
    const hosts = getHosts();

    // Cluster legend inside Hero 3D Stage
    const legend = document.getElementById("cluster-legend");
    legend.innerHTML = clusters
      .map(
        (c) => `
        <button type="button" class="legend-btn ${state.category === c.category ? "active" : ""}" data-category="${esc(c.category)}">
          <span class="pulse-dot ${esc(c.accentToken)}"></span>
          <span>${esc(c.shortLabel)} (${c.count})</span>
        </button>`
      )
      .join("");
    legend.querySelectorAll(".legend-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectCategoryFromTopology(btn.dataset.category));
    });

    // Category pills
    const catRow = document.getElementById("category-pills");
    catRow.innerHTML = [
      `<button type="button" class="filter-pill ${state.category === "All" ? "active" : ""}" data-cat="All">All <span class="count">${systems.length}</span></button>`,
      ...clusters.map(
        (c) =>
          `<button type="button" class="filter-pill ${state.category === c.category ? "active" : ""}" data-cat="${esc(c.category)}" data-accent="${esc(c.accentToken)}">${esc(c.shortLabel)} <span class="count">${c.count}</span></button>`
      ),
    ].join("");
    catRow.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        syncUI();
      });
    });

    // Host pills
    const hostRow = document.getElementById("host-pills");
    hostRow.innerHTML = [
      `<button type="button" class="filter-pill ${state.host === "All" ? "active" : ""}" data-host="All">All <span class="count">${systems.length}</span></button>`,
      ...hosts.map(
        (h) =>
          `<button type="button" class="filter-pill ${state.host === h.host ? "active" : ""}" data-host="${esc(h.host)}">${esc(h.host)} <span class="count">${h.count}</span></button>`
      ),
    ].join("");
    hostRow.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.host = btn.dataset.host;
        syncUI();
      });
    });
  }

  function selectCategoryFromTopology(cat) {
    state.category = state.category === cat ? "All" : cat;
    syncUI();
    document.getElementById("systems").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // =========================================================================
  // Cards Grid (with 3D Perspective Tilt + Radial Spotlight) & Matrix Table
  // =========================================================================
  function renderResults() {
    const filtered = getFilteredSystems();
    const grid = document.getElementById("cards-grid");
    const matrixShell = document.getElementById("matrix-shell");
    const emptyState = document.getElementById("empty-state");
    const summary = document.getElementById("results-summary");

    summary.textContent = `Showing ${filtered.length} of ${systems.length} systems`;

    if (filtered.length === 0) {
      grid.hidden = true;
      matrixShell.hidden = true;
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.hidden = state.view !== "grid";
    matrixShell.hidden = state.view !== "matrix";

    // Render 3D Cards
    grid.innerHTML = filtered
      .map(
        (s) => `
        <button type="button" class="sys-card" data-id="${esc(s.id)}" data-accent="${esc(s.accentToken)}">
          <div class="card-top-row">
            <span class="cat-pill">${esc(s.category)}</span>
            <span class="status-pill">
              <span class="pulse-dot ${esc(s.status === "live" ? "emerald" : s.accentToken)}"></span>
              <span>${esc(s.status)}</span>
            </span>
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
            <span class="card-cta">Inspect Case →</span>
          </div>
        </button>`
      )
      .join("");

    // Bind 3D tilt + spotlight + click on cards
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    grid.querySelectorAll(".sys-card").forEach((card) => {
      card.addEventListener("click", () => openDrawer(card.dataset.id, card));
      if (!reduced) {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const px = x / rect.width;
          const py = y / rect.height;
          const rotY = (px - 0.5) * 9; // max +-4.5 deg
          const rotX = (0.5 - py) * 9;
          card.style.setProperty("--mx", `${px * 100}%`);
          card.style.setProperty("--my", `${py * 100}%`);
          card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        });
        card.addEventListener("pointerleave", () => {
          card.style.transform = "";
        });
      }
    });

    // Render Matrix Table
    const tbody = document.getElementById("matrix-tbody");
    tbody.innerHTML = filtered
      .map(
        (s) => `
        <tr data-id="${esc(s.id)}">
          <td>
            <div class="matrix-title">${esc(s.systemTitle)}</div>
            <div class="mono-hint">${esc(s.name)}</div>
          </td>
          <td><span class="cat-pill" style="color:${accentHex(s.accentToken)};border-color:${accentHex(s.accentToken)}55;background:${accentHex(s.accentToken)}1a">${esc(s.category.split("&")[0].trim())}</span></td>
          <td class="matrix-problem">${esc(s.problem.summary)}</td>
          <td class="matrix-resolution">${esc(s.resolution.summary)}</td>
          <td>
            <div class="stack-row">
              ${s.stack.slice(0, 2).map((st) => `<span class="stack-tag">${esc(st)}</span>`).join("")}
            </div>
          </td>
          <td><span class="status-pill"><span class="pulse-dot ${esc(s.accentToken)}"></span>${esc(s.status)}</span></td>
          <td class="col-action"><span class="mono-label" style="color:${accentHex(s.accentToken)}">Inspect →</span></td>
        </tr>`
      )
      .join("");

    tbody.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => openDrawer(tr.dataset.id, tr));
    });
  }

  function syncUI() {
    renderFilters();
    renderResults();
    if (topologyController) topologyController.setActiveCategory(state.category);
  }

  // =========================================================================
  // Overview 3D Isometric Architecture Blueprint
  // =========================================================================
  function initOverviewArchitecture() {
    const host = document.getElementById("overview-isometric-host");
    const detailPanel = document.getElementById("overview-arch-details");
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
        renderOverviewDetail(detailPanel, controller, refArch, idx);
      },
    });

    explodeBtn.addEventListener("click", () => {
      const isExp = controller.toggleExplode();
      explodeBtn.textContent = isExp ? "Collapse Stack" : "Explode Layers";
    });
    explodeBtn.textContent = "Collapse Stack";
  }

  function renderOverviewDetail(panel, controller, refArch, activeIdx) {
    const metaList = window.LAYER_META;
    panel.innerHTML = `
      <div>
        <span class="mono-label muted">LAYER INSPECTOR</span>
        <h3 style="margin:6px 0 4px;font-family:var(--font-display);font-size:20px;letter-spacing:-0.02em">Click any plane to inspect</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary)">All ${systems.length} prototypes share this exact four-layer separation so detection stays transparent and deterministic.</p>
      </div>
      <div class="layer-selector-list">
        ${metaList
          .map(
            (l, i) => `
          <button type="button" class="layer-row-btn ${i === activeIdx ? "active" : ""}" data-idx="${i}" style="${i === activeIdx ? `border-color:${l.accent}88` : ""}">
            <div>
              <div class="layer-row-title" style="${i === activeIdx ? `color:${l.accent}` : ""}">${l.num} · ${esc(l.title)}</div>
              <div class="layer-row-desc">${esc(l.desc)}</div>
              <div class="stack-row" style="margin-top:8px">
                ${(refArch[l.key] || []).map((item) => `<span class="stack-tag">${esc(item)}</span>`).join("")}
              </div>
            </div>
          </button>`
          )
          .join("")}
      </div>
    `;

    panel.querySelectorAll(".layer-row-btn").forEach((btn) => {
      btn.addEventListener("click", () => controller.setSelected(Number(btn.dataset.idx)));
    });
  }

  // =========================================================================
  // Case-Study Inspector Drawer
  // =========================================================================
  const drawer = document.getElementById("inspector-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerBody = document.getElementById("drawer-body");

  function openDrawer(id, triggerEl) {
    const rec = systems.find((s) => s.id === id);
    if (!rec) return;

    state.drawerId = id;
    state.drawerTab = "problem";
    state.lastFocused = triggerEl || document.activeElement;

    const hex = accentHex(rec.accentToken);
    const catPill = document.getElementById("drawer-cat-pill");
    catPill.textContent = rec.category;
    catPill.style.color = hex;
    catPill.style.borderColor = `${hex}66`;
    catPill.style.background = `${hex}1f`;

    document.getElementById("drawer-status-text").textContent = rec.status;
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
    if (drawerIsoController) {
      drawerIsoController.destroy();
      drawerIsoController = null;
    }
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (state.lastFocused && typeof state.lastFocused.focus === "function") {
        state.lastFocused.focus();
      }
      state.drawerId = null;
    }, 260);
  }

  function moveTabIndicator(tabBtn) {
    const ind = document.getElementById("drawer-tab-indicator");
    ind.style.width = `${tabBtn.offsetWidth}px`;
    ind.style.transform = `translateX(${tabBtn.offsetLeft - 14}px)`;
  }

  function setDrawerTab(tabName) {
    state.drawerTab = tabName;
    const rec = systems.find((s) => s.id === state.drawerId);
    if (!rec) return;

    if (drawerIsoController) {
      drawerIsoController.destroy();
      drawerIsoController = null;
    }

    drawer.querySelectorAll(".drawer-tab").forEach((btn) => {
      const isAct = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
      if (isAct) moveTabIndicator(btn);
    });

    if (tabName === "problem") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          <div class="info-block coral">
            <h3 class="block-heading">Core Bottleneck</h3>
            <p style="margin:0;font-size:14.5px;color:#F8FAFC">${esc(rec.problem.summary)}</p>
          </div>
          <div class="info-block">
            <h3 class="block-heading">Observed Friction Signals</h3>
            <ul class="signal-list">
              ${rec.problem.signals.map((sig) => `<li>${esc(sig)}</li>`).join("")}
            </ul>
          </div>
          <div class="info-block emerald">
            <h3 class="block-heading">Target Resolution</h3>
            <p style="margin:0;font-size:14px;color:#F8FAFC">${esc(rec.resolution.summary)}</p>
          </div>
          <div class="metric-pair">
            <div class="metric-box">
              <div class="mono-label muted">Impact Metric</div>
              <div class="metric-box-val">${esc(rec.problem.impactLabel)}</div>
            </div>
            <div class="metric-box">
              <div class="mono-label muted">Outcome Status</div>
              <div class="metric-box-val">${esc(rec.resolution.outcomeLabel)}</div>
            </div>
          </div>
        </div>
      `;
    } else if (tabName === "steps") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          <div class="mono-label muted">Execution Timeline</div>
          <div class="exec-steps">
            ${rec.steps
              .map(
                (st) => `
              <div class="exec-step">
                <span class="exec-step-num">${esc(st.phase)}</span>
                <h4>${esc(st.title)}</h4>
                <p>${esc(st.detail)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (tabName === "architecture") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          <div class="info-block" style="padding:14px">
            <div class="stage-hud-top" style="margin-bottom:8px">
              <span class="mono-label">4-Layer Pipeline</span>
              <button type="button" class="chip-btn mono-label" id="drawer-explode-btn">Collapse Stack</button>
            </div>
            <div id="drawer-iso-host" class="iso-host" style="min-height:270px"></div>
            <div class="mono-hint" style="text-align:center;margin-top:6px">Drag to rotate · Click a plane to inspect exact steps</div>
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
            <h3 class="block-heading" style="color:${layer.accent}">${layer.num} · ${esc(layer.title)}</h3>
            <p style="margin:0 0 10px;font-size:13px;color:var(--text-secondary)">${esc(layer.desc)}</p>
            <div class="stack-row">
              ${items.map((it) => `<span class="stack-tag" style="color:#F8FAFC;border-color:${layer.accent}55">${esc(it)}</span>`).join("")}
            </div>
          `;
        },
      });

      explodeBtn.addEventListener("click", () => {
        const exp = drawerIsoController.toggleExplode();
        explodeBtn.textContent = exp ? "Collapse Stack" : "Explode Layers";
      });
    } else if (tabName === "preview") {
      drawerBody.innerHTML = `
        <div class="drawer-panel">
          ${rec.coldStartNote ? `<div class="cold-start-banner"><strong>Cold-start note:</strong> This runtime uses a Python backend host that may pause when idle and take a few seconds to wake on first request.</div>` : ""}
          ${
            rec.liveUrl
              ? `<div class="info-block" style="padding:10px">
                   <iframe src="${esc(rec.liveUrl)}" title="${esc(rec.systemTitle)}" sandbox="allow-scripts allow-same-origin" style="width:100%;height:320px;border:0;border-radius:8px;background:#07090F"></iframe>
                 </div>`
              : `<div class="preview-fallback">
                   <span class="pulse-dot amber"></span>
                   <h3 style="margin:0;font-family:var(--font-display);font-size:18px">Live URL Not Connected</h3>
                   <p style="margin:0;max-width:400px;font-size:13.5px;color:var(--text-secondary)">
                     To keep this atlas strictly anonymized and free of broken frames or fake links, no external preview URL is hardcoded. Connect a verified <code>liveUrl</code> in <code>src/data/prototypes.ts</code> to enable embedded preview.
                   </p>
                   <div class="stack-row" style="justify-content:center;margin-top:6px">
                     ${rec.stack.map((st) => `<span class="stack-tag">${esc(st)}</span>`).join("")}
                   </div>
                 </div>`
          }
          <div class="info-block">
            <h3 class="block-heading">Runtime Environment</h3>
            <p style="margin:0;font-size:13.5px;color:var(--text-secondary)">
              Target Host: <strong style="color:#F8FAFC">${esc(rec.host || "Standalone")}</strong> &nbsp;·&nbsp; Status: <strong style="color:#F8FAFC;text-transform:uppercase">${esc(rec.status)}</strong>
            </p>
          </div>
        </div>
      `;
    }
  }

  function stepDrawer(delta) {
    const filtered = getFilteredSystems();
    if (!filtered.length) return;
    const idx = filtered.findIndex((s) => s.id === state.drawerId);
    const nextIdx = (idx + delta + filtered.length) % filtered.length;
    openDrawer(filtered[nextIdx].id, state.lastFocused);
  }

  // =========================================================================
  // Scroll-Linked Methodology Progress Bar
  // =========================================================================
  function initScrollProgress() {
    const timeline = document.getElementById("methodology-timeline");
    const progress = document.getElementById("timeline-progress");
    if (!timeline || !progress) return;

    function update() {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = Math.max(0, Math.min(1, (vh * 0.8 - rect.top) / (rect.height + vh * 0.2)));
      progress.style.width = `${(pct * 100).toFixed(1)}%`;
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // =========================================================================
  // Wire Events & Boot
  // =========================================================================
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

    // Drawer controls
    document.getElementById("drawer-close-btn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll(".drawer-tab").forEach((btn) => {
      btn.addEventListener("click", () => setDrawerTab(btn.dataset.tab));
    });
    document.getElementById("drawer-prev-btn").addEventListener("click", () => stepDrawer(-1));
    document.getElementById("drawer-next-btn").addEventListener("click", () => stepDrawer(1));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.drawerId) closeDrawer();
    });

    // Copy email
    document.getElementById("copy-email-btn").addEventListener("click", async () => {
      const label = document.getElementById("copy-email-label");
      try {
        await navigator.clipboard.writeText(meta.owner.email);
        label.textContent = "Email Copied";
      } catch {
        label.textContent = meta.owner.email;
      }
      setTimeout(() => {
        label.textContent = "Copy Email";
      }, 2200);
    });

    window.addEventListener("resize", () => {
      if (state.drawerId) {
        const activeBtn = drawer.querySelector(".drawer-tab.active");
        if (activeBtn) moveTabIndicator(activeBtn);
      }
    });
  }

  function boot() {
    hydrateMeta();
    syncUI();
    bindEvents();
    initOverviewArchitecture();
    initScrollProgress();

    const host = document.getElementById("topology-canvas-host");
    const clusters = getClusters();
    // Wait briefly if Three.js CDN is still deferring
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
