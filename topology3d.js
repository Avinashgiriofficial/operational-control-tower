/* ==========================================================================
   Hero 3D Topology Scene (Three.js WebGL + Interactive 2D SVG Fallback)
   - Dynamic cluster nodes derived strictly from prototypes data
   - Curved splines + animated telemetry light pulses (outer -> core)
   - Mouse parallax, click node to filter showcase grid
   - Pauses via IntersectionObserver + document.visibilityState
   - Clean 2D SVG fallback for reduced-motion or WebGL unavailable
   ========================================================================== */

(function () {
  const ACCENT_HEX = {
    cyan: "#38BDF8",
    emerald: "#34D399",
    amber: "#FBBF24",
  };

  function createSvgFallback(host, clusters, onSelectCluster, modeBadge) {
    if (modeBadge) modeBadge.textContent = "SVG 2D";
    const w = 520;
    const h = 320;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.34;

    const nodes = clusters.map((c, i) => {
      const angle = (i / Math.max(clusters.length, 1)) * Math.PI * 2 - Math.PI / 2;
      return {
        ...c,
        x: cx + Math.cos(angle) * r * 1.18,
        y: cy + Math.sin(angle) * r * 0.92,
        hex: ACCENT_HEX[c.accentToken] || ACCENT_HEX.cyan,
      };
    });

    const lines = nodes
      .map((n) => {
        const mx = (n.x + cx) / 2;
        const my = (n.y + cy) / 2 - 18;
        return `
          <path d="M ${n.x} ${n.y} Q ${mx} ${my} ${cx} ${cy}" fill="none" stroke="${n.hex}" stroke-opacity="0.45" stroke-width="1.6"/>
          <circle r="3.5" fill="${n.hex}">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M ${n.x} ${n.y} Q ${mx} ${my} ${cx} ${cy}" />
          </circle>
        `;
      })
      .join("");

    const circles = nodes
      .map(
        (n) => `
        <g class="svg-cluster-node" data-category="${escapeAttr(n.category)}" style="cursor:pointer">
          <circle cx="${n.x}" cy="${n.y}" r="28" fill="${n.hex}" fill-opacity="0.12" stroke="${n.hex}" stroke-width="1.5"/>
          <circle cx="${n.x}" cy="${n.y}" r="8" fill="${n.hex}"/>
          <text x="${n.x}" y="${n.y + 44}" text-anchor="middle" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="11">${escapeHtml(n.shortLabel)} (${n.count})</text>
        </g>`
      )
      .join("");

    host.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" style="display:block;max-height:100%" role="img" aria-label="Cluster topology map">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="115" fill="none" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 6"/>
        <circle cx="${cx}" cy="${cy}" r="62" fill="url(#coreGlow)"/>
        ${lines}
        <g>
          <polygon points="${cx},${cy - 22} ${cx + 20},${cy} ${cx},${cy + 22} ${cx - 20},${cy}" fill="#0E131F" stroke="#38BDF8" stroke-width="1.8"/>
          <circle cx="${cx}" cy="${cy}" r="5" fill="#F8FAFC"/>
          <text x="${cx}" y="${cy + 38}" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">CONTROL CORE</text>
        </g>
        ${circles}
      </svg>
    `;

    host.querySelectorAll(".svg-cluster-node").forEach((g) => {
      g.addEventListener("click", () => onSelectCluster(g.dataset.category));
    });

    return { setActiveCategory() {}, destroy() {} };
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function initTopology3D(host, clusters, onSelectCluster) {
    const modeBadge = document.getElementById("topology-mode-badge");
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !window.THREE) {
      return createSvgFallback(host, clusters, onSelectCluster, modeBadge);
    }

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch (e) {
      return createSvgFallback(host, clusters, onSelectCluster, modeBadge);
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    host.innerHTML = "";
    host.appendChild(renderer.domElement);
    if (modeBadge) modeBadge.textContent = "WEBGL 3D";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.4, 8.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambient);
    const pointLight = new THREE.PointLight(0x38bdf8, 1.6, 20);
    pointLight.position.set(0, 2, 4);
    scene.add(pointLight);

    // Central translucent core (low-poly icosahedron + wireframe shell)
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e1a2f,
      emissive: 0x164e63,
      emissiveIntensity: 0.45,
      metalness: 0.25,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const coreWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 })
    );
    coreWire.scale.setScalar(1.06);
    rootGroup.add(coreWire);

    // Orbit ring
    const ringGeo = new THREE.TorusGeometry(2.85, 0.012, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.18 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.46;
    rootGroup.add(ring);

    // Dynamic cluster nodes + curved splines + animated pulses
    const interactiveMeshes = [];
    const pulses = [];
    const clusterGroups = new Map();

    clusters.forEach((c, idx) => {
      const angle = (idx / Math.max(clusters.length, 1)) * Math.PI * 2 - Math.PI / 2 + 0.35;
      const radius = 2.85;
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * 1.15 + (idx % 2 === 0 ? 0.35 : -0.35),
        Math.sin(angle) * 1.45
      );
      const colorHex = new THREE.Color(ACCENT_HEX[c.accentToken] || ACCENT_HEX.cyan);

      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pos);

      const nodeGeo = new THREE.OctahedronGeometry(0.42, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.35,
        metalness: 0.3,
        roughness: 0.25,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.userData = { category: c.category };
      nodeGroup.add(nodeMesh);
      interactiveMeshes.push(nodeMesh);

      const haloGeo = new THREE.SphereGeometry(0.62, 16, 12);
      const haloMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.13,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      nodeGroup.add(halo);

      // Tiny satellite dots proportional to record count (capped for clean geometry)
      const satCount = Math.min(6, Math.max(3, Math.round(c.count / 3)));
      for (let s = 0; s < satCount; s++) {
        const sa = (s / satCount) * Math.PI * 2;
        const sat = new THREE.Mesh(
          new THREE.SphereGeometry(0.06, 8, 8),
          new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.8 })
        );
        sat.position.set(Math.cos(sa) * 0.78, Math.sin(sa) * 0.38, Math.sin(sa) * 0.78);
        nodeGroup.add(sat);
      }

      rootGroup.add(nodeGroup);
      clusterGroups.set(c.category, { nodeMesh, nodeMat, haloMat, baseScale: 1 });

      // Smooth curved spline outer -> core
      const mid = pos.clone().multiplyScalar(0.5);
      mid.y += idx % 2 === 0 ? 0.65 : -0.65;
      const curve = new THREE.QuadraticBezierCurve3(pos, mid, new THREE.Vector3(0, 0, 0));
      const pts = curve.getPoints(32);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.42 });
      rootGroup.add(new THREE.Line(lineGeo, lineMat));

      // Animated telemetry light pulse
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      rootGroup.add(pulse);
      pulses.push({ mesh: pulse, curve, offset: idx * 0.31, speed: 0.32 + idx * 0.04 });
    });

    // Resize handling
    function resize() {
      const rect = host.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    }
    resize();
    window.addEventListener("resize", resize);

    // Mouse parallax & click raycasting
    const mouse = { x: 0, y: 0 };
    const pointer = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();

    function onPointerMove(e) {
      const rect = host.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    }

    function onPointerClick(e) {
      const rect = host.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const cat = hits[0].object.userData.category;
        if (cat && onSelectCluster) onSelectCluster(cat);
      }
    }

    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("click", onPointerClick);

    // Pause when off-screen or tab hidden
    let isVisible = true;
    let isTabVisible = document.visibilityState === "visible";
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabVisible && !rafId) startLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    function onVisibilityChange() {
      isTabVisible = document.visibilityState === "visible";
      if (isVisible && isTabVisible && !rafId) startLoop();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Gentle core & ring motion
      coreMesh.rotation.y += dt * 0.22;
      coreWire.rotation.y -= dt * 0.16;
      ring.rotation.z += dt * 0.06;

      // Smooth mouse parallax
      const targetRotY = mouse.x * 0.38 + Math.sin(elapsed * 0.25) * 0.12;
      const targetRotX = mouse.y * 0.22 + 0.14;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.06;

      // Move telemetry pulses outer -> core
      pulses.forEach((p) => {
        const t = (elapsed * p.speed + p.offset) % 1;
        p.curve.getPointAt(t, p.mesh.position);
      });

      renderer.render(scene, camera);
    }

    function startLoop() {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
    startLoop();

    return {
      setActiveCategory(activeCat) {
        clusterGroups.forEach((entry, cat) => {
          const isMatch = activeCat === "All" || activeCat === cat;
          entry.nodeMat.emissiveIntensity = isMatch ? 0.65 : 0.12;
          entry.haloMat.opacity = isMatch ? 0.2 : 0.04;
          entry.nodeMesh.scale.setScalar(activeCat === cat ? 1.24 : 1);
        });
      },
      destroy() {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        host.removeEventListener("pointermove", onPointerMove);
        host.removeEventListener("click", onPointerClick);
        io.disconnect();
        renderer.dispose();
      },
    };
  }

  window.initTopology3D = initTopology3D;
})();
