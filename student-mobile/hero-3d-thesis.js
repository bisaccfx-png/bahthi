// Procedural Three.js Graduation Thesis + Mortarboard Showcase (img2threejs code-only craft).
// Lazy-loaded on the landing page only; pauses off-screen, honors prefers-reduced-motion,
// and falls back cleanly to the static card preview when WebGL is unavailable.

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

function makeLinenBumpTexture(THREE, repeatX = 6, repeatY = 6) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 2) {
    for (let x = 0; x < 128; x += 2) {
      const weave = ((x + y) % 4 === 0 ? 16 : -12) + (((x * 7 + y * 13) % 9) - 4);
      const v = Math.max(88, Math.min(168, 128 + weave));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

function makePageEdgesTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#f4f1e8";
  ctx.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "#ded9cc" : "#ebe6da";
    ctx.fillRect(0, y, 64, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

function makeCoverArtworkTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Deep academic navy leatherette base
  const bg = ctx.createLinearGradient(0, 0, 512, 680);
  bg.addColorStop(0, "#152544");
  bg.addColorStop(1, "#0d172c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 680);

  // Subtle gold embossed double border
  ctx.strokeStyle = "#d9a944";
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, 444, 612);
  ctx.strokeStyle = "rgba(217, 169, 68, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(46, 46, 420, 588);

  // Top academic emblem ring
  ctx.beginPath();
  ctx.arc(256, 148, 38, 0, Math.PI * 2);
  ctx.strokeStyle = "#e3b856";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 148, 28, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(227, 184, 86, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Inner diamond star
  ctx.fillStyle = "#e3b856";
  ctx.beginPath();
  ctx.moveTo(256, 128);
  ctx.lineTo(268, 148);
  ctx.lineTo(256, 168);
  ctx.lineTo(244, 148);
  ctx.closePath();
  ctx.fill();

  // Embossed horizontal rules representing Arabic thesis title block
  ctx.fillStyle = "#f2d282";
  ctx.fillRect(116, 232, 280, 12);
  ctx.fillStyle = "rgba(242, 210, 130, 0.82)";
  ctx.fillRect(146, 262, 220, 9);
  ctx.fillStyle = "rgba(242, 210, 130, 0.52)";
  ctx.fillRect(178, 290, 156, 6);

  // Accent divider
  ctx.fillStyle = "#00c896";
  ctx.fillRect(216, 336, 80, 4);

  // Bottom metadata bars
  ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
  ctx.fillRect(156, 512, 200, 6);
  ctx.fillStyle = "rgba(255, 255, 255, 0.30)";
  ctx.fillRect(190, 534, 132, 5);
  ctx.fillStyle = "#e3b856";
  ctx.fillRect(212, 566, 88, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeRoundedRectShape(THREE, width, height, radius) {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w, h);
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);
  return shape;
}

export function createThesisEmblemModel(THREE) {
  const root = new THREE.Group();
  root.name = "bahthi-thesis-emblem";

  const linenBump = makeLinenBumpTexture(THREE, 7, 7);
  const pageEdgesTex = makePageEdgesTexture(THREE);
  const coverArtTex = makeCoverArtworkTexture(THREE);

  // Materials
  const coverMat = new THREE.MeshPhysicalMaterial({
    color: 0x162647,
    roughness: 0.62,
    metalness: 0.08,
    clearcoat: 0.14,
    clearcoatRoughness: 0.42,
    bumpMap: linenBump,
    bumpScale: 0.01,
  });

  const coverTopMat = new THREE.MeshPhysicalMaterial({
    map: coverArtTex,
    roughness: 0.56,
    metalness: 0.12,
    clearcoat: 0.18,
    clearcoatRoughness: 0.38,
    bumpMap: linenBump,
    bumpScale: 0.008,
  });

  const pageMat = new THREE.MeshStandardMaterial({
    color: 0xf7f5ef,
    map: pageEdgesTex,
    roughness: 0.86,
    metalness: 0.02,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe2b03b,
    roughness: 0.28,
    metalness: 0.72,
  });

  const goldDeepMat = new THREE.MeshStandardMaterial({
    color: 0xb9851c,
    roughness: 0.38,
    metalness: 0.58,
  });

  const emeraldRibbonMat = new THREE.MeshStandardMaterial({
    color: 0x00c896,
    roughness: 0.42,
    metalness: 0.16,
  });

  const capBoardMat = new THREE.MeshStandardMaterial({
    color: 0x1b202b,
    roughness: 0.68,
    metalness: 0.14,
    bumpMap: linenBump,
    bumpScale: 0.011,
  });

  const capCrownMat = new THREE.MeshStandardMaterial({
    color: 0x131720,
    roughness: 0.78,
    metalness: 0.1,
    bumpMap: linenBump,
    bumpScale: 0.009,
  });

  // 1. Bound Graduation Thesis Volume
  const bookGroup = new THREE.Group();
  bookGroup.name = "thesis-volume";
  bookGroup.position.set(0.04, -0.34, 0.08);
  bookGroup.rotation.set(0.06, -0.26, 0.03);
  root.add(bookGroup);

  const bookW = 1.72;
  const bookD = 2.24;
  const boardH = 0.052;
  const pagesH = 0.32;

  // Bottom hardcover board
  const boardGeo = new THREE.BoxGeometry(bookW, boardH, bookD);
  const bottomBoard = new THREE.Mesh(boardGeo, coverMat);
  bottomBoard.position.y = -pagesH / 2 - boardH / 2;
  bookGroup.add(bottomBoard);

  // Page block (slightly inset from cover boards)
  const pageBlockGeo = new THREE.BoxGeometry(bookW - 0.08, pagesH, bookD - 0.08);
  const pageBlock = new THREE.Mesh(pageBlockGeo, pageMat);
  pageBlock.position.set(0.02, 0, 0);
  bookGroup.add(pageBlock);

  // Top hardcover board with embossed cover artwork on top face
  const topBoardMats = [coverMat, coverMat, coverTopMat, coverMat, coverMat, coverMat];
  const topBoard = new THREE.Mesh(boardGeo, topBoardMats);
  topBoard.position.y = pagesH / 2 + boardH / 2;
  bookGroup.add(topBoard);

  // Rounded spine on the right side (RTL Arabic book spine sits on the right!)
  const spineGeo = new THREE.CylinderGeometry(
    (pagesH + boardH * 2) / 2,
    (pagesH + boardH * 2) / 2,
    bookD,
    24,
    1,
    false,
    0,
    Math.PI
  );
  spineGeo.rotateX(Math.PI / 2);
  const spineMesh = new THREE.Mesh(spineGeo, coverMat);
  spineMesh.position.set(bookW / 2 - 0.02, 0, 0);
  bookGroup.add(spineMesh);

  // Three raised gold foil spine bands
  const spineRadius = (pagesH + boardH * 2) / 2 + 0.006;
  const bandGeo = new THREE.CylinderGeometry(spineRadius, spineRadius, 0.042, 20, 1, false, 0, Math.PI);
  bandGeo.rotateX(Math.PI / 2);
  for (const zOff of [-0.74, 0, 0.74]) {
    const band = new THREE.Mesh(bandGeo, goldMat);
    band.position.set(bookW / 2 - 0.02, 0, zOff);
    bookGroup.add(band);
  }

  // Emerald satin bookmark ribbon emerging from bottom front
  const ribbonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 0.02, bookD / 2 - 0.14),
    new THREE.Vector3(-0.22, -0.04, bookD / 2 + 0.12),
    new THREE.Vector3(-0.30, -0.22, bookD / 2 + 0.30),
    new THREE.Vector3(-0.26, -0.40, bookD / 2 + 0.42),
  ]);
  const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 22, 0.028, 6, false);
  ribbonGeo.scale(1.6, 0.35, 1);
  const ribbonMesh = new THREE.Mesh(ribbonGeo, emeraldRibbonMat);
  bookGroup.add(ribbonMesh);

  // Subtle floating 6-page sample fan next to the thesis (symbolizing "6 صفحات مجاناً")
  const sampleFan = new THREE.Group();
  sampleFan.name = "free-six-pages-fan";
  sampleFan.position.set(-0.92, -0.14, 0.34);
  sampleFan.rotation.set(0.14, 0.28, -0.06);
  root.add(sampleFan);

  const sheetGeo = new THREE.BoxGeometry(0.68, 0.012, 0.92);
  for (let i = 0; i < 6; i += 1) {
    const sheetMat = new THREE.MeshStandardMaterial({
      color: i === 5 ? 0xffffff : 0xf2f5fb,
      roughness: 0.76,
      metalness: 0.04,
    });
    const sheet = new THREE.Mesh(sheetGeo, sheetMat);
    sheet.position.set(i * 0.032, i * 0.028, -i * 0.022);
    sheet.rotation.y = (i - 2.5) * 0.055;
    sampleFan.add(sheet);
  }
  // Tiny emerald accent header bar on the top sample page
  const topBarGeo = new THREE.BoxGeometry(0.46, 0.008, 0.06);
  const topBar = new THREE.Mesh(topBarGeo, emeraldRibbonMat);
  topBar.position.set(5 * 0.032, 5 * 0.028 + 0.01, -5 * 0.022 - 0.28);
  topBar.rotation.y = (5 - 2.5) * 0.055;
  sampleFan.add(topBar);

  // 2. Graduation Mortarboard perched on top of the thesis
  const capGroup = new THREE.Group();
  capGroup.name = "graduation-mortarboard";
  capGroup.position.set(0.16, 0.42, -0.04);
  capGroup.rotation.set(0.1, 0.14, -0.07);
  capGroup.scale.setScalar(0.76);
  root.add(capGroup);

  const boardShape = makeRoundedRectShape(THREE, 1.96, 1.96, 0.08);
  const capBoardGeo = new THREE.ExtrudeGeometry(boardShape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: 6,
  });
  capBoardGeo.rotateX(Math.PI / 2);
  capBoardGeo.rotateY(Math.PI / 4);
  capBoardGeo.translate(0, 0.26, 0);
  capGroup.add(new THREE.Mesh(capBoardGeo, capBoardMat));

  const crownProfile = [
    new THREE.Vector2(0.01, 0.21),
    new THREE.Vector2(0.55, 0.20),
    new THREE.Vector2(0.60, 0.04),
    new THREE.Vector2(0.64, -0.18),
    new THREE.Vector2(0.66, -0.36),
    new THREE.Vector2(0.63, -0.39),
  ];
  const crownGeo = new THREE.LatheGeometry(crownProfile, 32);
  capGroup.add(new THREE.Mesh(crownGeo, capCrownMat));

  const rimBandGeo = new THREE.TorusGeometry(0.65, 0.025, 8, 32);
  rimBandGeo.rotateX(Math.PI / 2);
  rimBandGeo.translate(0, -0.35, 0);
  capGroup.add(new THREE.Mesh(rimBandGeo, capBoardMat));

  // Center button
  const btnGeo = new THREE.CylinderGeometry(0.085, 0.1, 0.04, 18);
  btnGeo.translate(0, 0.295, 0);
  capGroup.add(new THREE.Mesh(btnGeo, goldMat));

  // Braided gold cord to edge
  const edgeX = 0.76;
  const edgeZ = 0.64;
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 0.288, 0.04),
    new THREE.Vector3(0.35, 0.288, 0.28),
    new THREE.Vector3(0.63, 0.284, 0.52),
    new THREE.Vector3(edgeX, 0.258, edgeZ),
    new THREE.Vector3(edgeX + 0.05, 0.16, edgeZ + 0.03),
  ]);
  const cordGeo = new THREE.TubeGeometry(cordCurve, 24, 0.022, 8, false);
  capGroup.add(new THREE.Mesh(cordGeo, goldMat));

  // Swinging gold tassel pendulum
  const tasselPivot = new THREE.Group();
  tasselPivot.position.set(edgeX + 0.05, 0.16, edgeZ + 0.03);
  capGroup.add(tasselPivot);

  const dropGeo = new THREE.CylinderGeometry(0.018, 0.02, 0.26, 8);
  dropGeo.translate(0, -0.13, 0);
  tasselPivot.add(new THREE.Mesh(dropGeo, goldMat));

  const knotGeo = new THREE.SphereGeometry(0.055, 14, 12);
  knotGeo.scale(1, 1.35, 1);
  knotGeo.translate(0, -0.28, 0);
  tasselPivot.add(new THREE.Mesh(knotGeo, goldMat));

  const strandGeo = new THREE.CylinderGeometry(0.008, 0.011, 0.56, 5);
  strandGeo.translate(0, -0.28, 0);
  const strands = new THREE.Group();
  strands.position.y = -0.34;
  tasselPivot.add(strands);

  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const strand = new THREE.Mesh(strandGeo, i % 3 === 0 ? goldDeepMat : goldMat);
    strand.position.set(Math.cos(angle) * 0.032, 0, Math.sin(angle) * 0.032);
    strand.rotation.z = -Math.cos(angle) * 0.12;
    strand.rotation.x = Math.sin(angle) * 0.12;
    strands.add(strand);
  }

  // Framing pose
  root.rotation.set(0.32, -0.22, 0.02);

  return {
    root,
    capGroup,
    sampleFan,
    tasselPivot,
    dispose() {
      linenBump?.dispose();
      pageEdgesTex?.dispose();
      coverArtTex?.dispose();
      root.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
    },
  };
}

export function mountHeroThesis3D(container, { onReady, onFail } = {}) {
  if (!container) return { destroy() {} };

  let destroyed = false;
  let rafId = 0;
  let renderer = null;
  let model = null;
  let io = null;
  let ro = null;
  let visible = true;

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  let targetRotY = -0.22;
  let targetRotX = 0.32;
  let currentRotY = targetRotY;
  let currentRotX = targetRotX;
  let dragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  const onPointerMove = (e) => {
    if (reducedMotion) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (dragging) {
      const dx = (e.clientX - lastPointerX) / rect.width;
      const dy = (e.clientY - lastPointerY) / rect.height;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      targetRotY = Math.max(-1.05, Math.min(0.65, targetRotY + dx * 2.4));
      targetRotX = Math.max(0.08, Math.min(0.72, targetRotX + dy * 1.4));
      return;
    }
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = -0.22 + nx * 0.24;
    targetRotX = 0.32 + ny * 0.14;
  };

  const onPointerDown = (e) => {
    if (reducedMotion) return;
    dragging = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  };

  const onPointerUp = () => {
    dragging = false;
  };

  const onPointerLeave = () => {
    dragging = false;
    targetRotY = -0.22;
    targetRotX = 0.32;
  };

  (async () => {
    try {
      const THREE = await import(THREE_CDN);
      if (destroyed) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
      camera.position.set(0.16, 1.75, 5.95);
      camera.lookAt(-0.14, -0.04, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = "hero-3d-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");

      // Studio 3-point lighting
      scene.add(new THREE.HemisphereLight(0xdbeafe, 0x162238, 0.95));

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(3.2, 4.8, 4.2);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xf6c968, 1.25);
      rimLight.position.set(-3.4, 2.4, -2.5);
      scene.add(rimLight);

      const emeraldFill = new THREE.PointLight(0x00c896, 0.85, 9);
      emeraldFill.position.set(-2.2, -0.4, 2.2);
      scene.add(emeraldFill);

      model = createThesisEmblemModel(THREE);
      scene.add(model.root);

      const resize = () => {
        if (!renderer || destroyed) return;
        const w = Math.max(220, container.clientWidth || 320);
        const h = Math.max(220, container.clientHeight || 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        renderer.render(scene, camera);
      };

      container.appendChild(renderer.domElement);
      resize();
      renderer.render(scene, camera);
      onReady?.();

      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver(resize);
        ro.observe(container);
      }

      if (typeof IntersectionObserver !== "undefined") {
        io = new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        io.observe(container);
      }

      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, { passive: true });

      if (reducedMotion) {
        renderer.render(scene, camera);
        return;
      }

      const start = performance.now();
      const tick = (now) => {
        if (destroyed) return;
        rafId = requestAnimationFrame(tick);
        if (!visible) return;

        const t = (now - start) * 0.001;
        currentRotY += (targetRotY - currentRotY) * 0.07;
        currentRotX += (targetRotX - currentRotX) * 0.07;

        model.root.rotation.y = currentRotY + Math.sin(t * 0.65) * 0.06;
        model.root.rotation.x = currentRotX + Math.cos(t * 0.5) * 0.025;
        model.root.position.y = Math.sin(t * 1.1) * 0.045;
        model.sampleFan.position.y = -0.14 + Math.sin(t * 1.3 + 0.8) * 0.028;
        model.tasselPivot.rotation.z = Math.sin(t * 1.65) * 0.07;

        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(tick);
    } catch {
      onFail?.();
    }
  })();

  return {
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      ro?.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      model?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement?.remove();
      }
      renderer = null;
      model = null;
    },
  };
}
