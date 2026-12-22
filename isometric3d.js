/* ==========================================================================
   3D Isometric 4-Layer Architecture Inspector — Monochrome Editorial Style
   Inverted crisp white active layer on matte black canvas
   ========================================================================== */

(function () {
  const LAYER_META = [
    {
      key: "ingestion",
      num: "01",
      title: "Ingestion Layer",
      shortTitle: "Ingestion",
      desc: "Source signals, logs, documents, webhooks, and CSV exports normalized into a single event queue.",
    },
    {
      key: "rulesEngine",
      num: "02",
      title: "Analytics & Rules Layer",
      shortTitle: "Rules Engine",
      desc: "Deterministic SLA clocks, variance thresholds, discrepancy detection, and risk-tier scoring.",
    },
    {
      key: "aiLayer",
      num: "03",
      title: "AI / Automation Layer",
      shortTitle: "AI / Automation",
      desc: "Vision OCR, clustering, evidence synthesis, and human-reviewed response drafting.",
    },
    {
      key: "actionLayer",
      num: "04",
      title: "Action Layer",
      shortTitle: "Action",
      desc: "Escalation queues, customer outreach checks, export ledgers, and closed-loop resolution tracking.",
    },
  ];

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function createIsometricInspector(host, architecture, options = {}) {
    let selectedIndex = options.initialSelected ?? 0;
    let exploded = options.initialExploded ?? true;
    let rotX = 56;
    let rotZ = -34;
    let dragging = false;
    let startX = 0;
    let startY = 0;

    const scene = document.createElement("div");
    scene.className = "iso-scene";
    host.innerHTML = "";
    host.appendChild(scene);

    const planes = LAYER_META.map((layer, idx) => {
      const items = (architecture && architecture[layer.key]) || [];
      const el = document.createElement("div");
      el.className = "iso-plane";
      el.dataset.layerIdx = String(idx);
      el.innerHTML = `
        <div class="iso-plane-header">
          <div>
            <div class="iso-plane-num">Layer ${layer.num}</div>
            <div class="iso-plane-title">${esc(layer.shortTitle)}</div>
          </div>
          <span class="iso-plane-num">${layer.num}</span>
        </div>
        <div class="iso-plane-chips">
          ${items.slice(0, 3).map((item) => `<span class="iso-chip">${esc(item)}</span>`).join("")}
        </div>
      `;

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        selectedIndex = idx;
        renderTransforms();
        if (options.onSelectLayer) options.onSelectLayer(LAYER_META[idx], items, idx);
      });

      el.addEventListener("pointerenter", () => {
        if (!dragging) {
          el.dataset.hovered = "1";
          renderTransforms();
        }
      });

      el.addEventListener("pointerleave", () => {
        delete el.dataset.hovered;
        renderTransforms();
      });

      scene.appendChild(el);
      return el;
    });

    function renderTransforms() {
      scene.style.transform = `rotateX(${rotX}deg) rotateZ(${rotZ}deg)`;
      const gap = exploded ? 44 : 18;
      planes.forEach((el, idx) => {
        const isSelected = idx === selectedIndex;
        const isHovered = el.dataset.hovered === "1";
        const baseZ = (idx - 1.5) * gap;
        const lift = isSelected ? 12 : isHovered ? 7 : 0;
        el.style.transform = `translateZ(${baseZ + lift}px)`;
        el.classList.toggle("selected", isSelected);
      });
    }

    function onDown(e) {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
    }

    function onMove(e) {
      if (!dragging) return;
      rotZ = Math.max(-72, Math.min(18, rotZ + (e.clientX - startX) * 0.45));
      rotX = Math.max(28, Math.min(72, rotX - (e.clientY - startY) * 0.35));
      startX = e.clientX;
      startY = e.clientY;
      renderTransforms();
    }

    function onUp() { dragging = false; }

    host.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    renderTransforms();
    if (options.onSelectLayer) {
      const l = LAYER_META[selectedIndex];
      options.onSelectLayer(l, (architecture && architecture[l.key]) || [], selectedIndex);
    }

    return {
      setSelected(idx) {
        selectedIndex = idx;
        renderTransforms();
        if (options.onSelectLayer) {
          const l = LAYER_META[selectedIndex];
          options.onSelectLayer(l, (architecture && architecture[l.key]) || [], selectedIndex);
        }
      },
      toggleExplode() {
        exploded = !exploded;
        renderTransforms();
        return exploded;
      },
      destroy() {
        host.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      },
    };
  }

  window.LAYER_META = LAYER_META;
  window.createIsometricInspector = createIsometricInspector;
})();
