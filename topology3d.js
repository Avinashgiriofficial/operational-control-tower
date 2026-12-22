/* ==========================================================================
   Hero 3D Topology Scene — Monochrome Editorial Style
   Crisp white/silver wireframe geometry + light telemetry pulses on matte black
   ========================================================================== */

(function () {
  const MONO_TONE = {
    cyan: "#FFFFFF",
    emerald: "#D1D5DB",
    amber: "#9CA3AF",
  };

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function createSvgFallback(host, clusters, onSelectCluster, modeBadge) {
    if (modeBadge) modeBadge.textContent = "SVG 2D";
    const w = 480;
    const h = 300;
    const cx = w / 2;
    const cy = h / 2;
    const r = 104;

    const nodes = clusters.map((c, i) => {
      const angle = (i / Math.max(clusters.length, 1)) * Math.PI * 2 - Math.PI / 2;
      return {
        ...c,
        x: cx + Math.cos(angle) * r * 1.24,
        y: cy + Math.sin(angle) * r * 0.9,
      };
    });

    const lines = nodes
      .map((n) => {
        const mx = (n.x + cx) / 2;
        const my = (n.y + cy) / 2 - 16;
        return `
          <path d="M ${n.x} ${n.y} Q ${mx} ${my} ${cx} ${cy}" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.2"/>
          <circle r="3" fill="#FFFFFF">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M ${n.x} ${n.y} Q ${mx} ${my} ${cx} ${cy}" />
          </circle>
        `;
      })
      .join("");

    const circles = nodes
      .map(
        (n, idx) => `
        <g class="svg-cluster-node" data-category="${esc(n.category)}" style="cursor:pointer">
          <circle cx="${n.x}" cy="${n.y}" r="26" fill="rgba(255,255,255,0.06)" stroke="#FFFFFF" stroke-width="1.2"/>
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#FFFFFF" font-family="IBM Plex Mono, monospace" font-size="10">0${idx + 1}</text>
          <text x="${n.x}" y="${n.y + 42}" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-family="IBM Plex Mono, monospace" font-size="10">${esc(n.shortLabel)} (${n.count})</text>
        </g>`
      )
      .join("");

    host.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" style="display:block;max-height:100%" role="img" aria-label="Cluster topology map">
        <circle cx="${cx}" cy="${cy}" r="106" fill="none" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3 5"/>
        <circle cx="${cx}" cy="${cy}" r="54" fill="none" stroke="rgba(255,255,255,0.10)"/>
        ${lines}
        <g>
          <circle cx="${cx}" cy="${cy}" r="22" fill="#0B0B0C" stroke="#FFFFFF" stroke-width="1.4"/>
          <circle cx="${cx}" cy="${cy}" r="4" fill="#FFFFFF"/>
          <text x="${cx}" y="${cy + 36}" text-anchor="middle" fill="rgba(255,255,255,0.52)" font-family="IBM Plex Mono, monospace" font-size="9">CORE</text>
        </g>
        ${circles}
      </svg>
    `;

    host.querySelectorAll(".svg-cluster-node").forEach((g) => {
      g.addEventListener("click", () => onSelectCluster(g.dataset.category));
    });

    return { setActiveCategory() {}, destroy() {} };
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    host.innerHTML = "";
    host.appendChild(renderer.domElement);
    if (modeBadge) modeBadge.textContent = "3D LIVE";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.4, 8.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const keyLight = new THREE.PointLight(0xffffff, 1.2, 24);
    keyLight.position.set(2, 3, 5);
    scene.add(keyLight);

    // Central crisp wireframe icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMesh = new THREE.Mesh(
      coreGeo,
      new THREE.MeshBasicMaterial({ color: 0x111113, transparent: true, opacity: 0.9 })
    );
    rootGroup.add(coreMesh);

    const coreWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.52 })
    );
    coreWire.scale.setScalar(1.06);
    rootGroup.add(coreWire);

    // Editorial double vinyl rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.01, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 })
    );
    ring1.rotation.x = Math.PI * 0.46;
    rootGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.1 })
    );
    ring2.rotation.x = Math.PI * 0.54;
    rootGroup.add(ring2);

    const interactiveMeshes = [];
    const pulses = [];
    const clusterGroups = new Map();

    clusters.forEach((c, idx) => {
      const angle = (idx / Math.max(clusters.length, 1)) * Math.PI * 2 - Math.PI / 2 + 0.35;
      const pos = new THREE.Vector3(
        Math.cos(angle) * 2.75,
        Math.sin(angle) * 1.08 + (idx % 2 === 0 ? 0.32 : -0.32),
        Math.sin(angle) * 1.35
      );
      const tone = new THREE.Color(MONO_TONE[c.accentToken] || "#FFFFFF");

      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pos);

      const nodeGeo = new THREE.OctahedronGeometry(0.38, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: tone,
        emissive: 0xffffff,
        emissiveIntensity: 0.18,
        roughness: 0.25,
        metalness: 0.2,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.userData = { category: c.category };
      nodeGroup.add(nodeMesh);
      interactiveMeshes.push(nodeMesh);

      const wire = new THREE.LineSegments(
        new THREE.WireframeGeometry(nodeGeo),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 })
      );
      wire.scale.setScalar(1.32);
      nodeGroup.add(wire);

      rootGroup.add(nodeGroup);
      clusterGroups.set(c.category, { nodeMesh, nodeMat, wire });

      // Smooth curved spline outer -> core
      const mid = pos.clone().multiplyScalar(0.5);
      mid.y += idx % 2 === 0 ? 0.55 : -0.55;
      const curve = new THREE.QuadraticBezierCurve3(pos, mid, new THREE.Vector3(0, 0, 0));
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      rootGroup.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.26 })));

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      rootGroup.add(pulse);
      pulses.push({ mesh: pulse, curve, offset: idx * 0.33, speed: 0.32 + idx * 0.04 });
    });

    function resize() {
      const rect = host.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    }
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0, y: 0 };
    const pointer = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();

    function onMove(e) {
      const rect = host.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    }

    function onClick(e) {
      const rect = host.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0 && onSelectCluster) onSelectCluster(hits[0].object.userData.category);
    }

    host.addEventListener("pointermove", onMove);
    host.addEventListener("click", onClick);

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

    function onVis() {
      isTabVisible = document.visibilityState === "visible";
      if (isVisible && isTabVisible && !rafId) startLoop();
    }
    document.addEventListener("visibilitychange", onVis);

    let last = performance.now();
    let elapsed = 0;

    function animate(now) {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      coreMesh.rotation.y += dt * 0.2;
      coreWire.rotation.y -= dt * 0.14;
      ring1.rotation.z += dt * 0.05;
      ring2.rotation.z -= dt * 0.04;

      const tY = mouse.x * 0.36 + Math.sin(elapsed * 0.22) * 0.14;
      const tX = mouse.y * 0.2 + 0.12;
      rootGroup.rotation.y += (tY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (tX - rootGroup.rotation.x) * 0.06;

      pulses.forEach((p) => {
        p.curve.getPointAt((elapsed * p.speed + p.offset) % 1, p.mesh.position);
      });

      renderer.render(scene, camera);
    }

    function startLoop() {
      last = performance.now();
      rafId = requestAnimationFrame(animate);
    }
    startLoop();

    return {
      setActiveCategory(activeCat) {
        clusterGroups.forEach((entry, cat) => {
          const isMatch = activeCat === "All" || activeCat === cat;
          entry.nodeMat.emissiveIntensity = isMatch ? 0.38 : 0.04;
          entry.nodeMesh.scale.setScalar(activeCat === cat ? 1.28 : 1);
          entry.wire.material.opacity = isMatch ? 0.52 : 0.15;
        });
      },
      destroy() {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onVis);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("click", onClick);
        io.disconnect();
        renderer.dispose();
      },
    };
  }

  window.initTopology3D = initTopology3D;
})();
