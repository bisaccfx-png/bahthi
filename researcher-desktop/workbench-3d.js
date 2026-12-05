// Procedural Three.js Researcher Academic Workbench Sculpture (img2threejs code-only craft).
// Lazy-loaded on demand; supports pointer orbit, raycast part inspection, and Explode/Assemble mode.
// Pauses off-screen, honors prefers-reduced-motion, and disposes all GPU resources cleanly.

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const PART_LABELS_AR = {
  "thesis-manuscript": "مجلّد بحث التخرج الكامل",
  "six-page-folio": "عيّنة الـ 6 صفحات المجانية",
  "academic-fountain-pen": "قلم التحرير والمراجعة الأكاديمية",
  "verification-seal-stamp": "ختم التدقيق والاعتماد العلمي",
};

function makeLinenBumpTexture(THREE, repeatX = 7, repeatY = 7) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 2) {
    for (let x = 0; x < 128; x += 2) {
      const weave = ((x + y) % 4 === 0 ? 15 : -11) + (((x * 5 + y * 11) % 7) - 3);
      const v = Math.max(90, Math.min(166, 128 + weave));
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
  ctx.fillStyle = "#f5f2e9";
  ctx.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "#ddd7c8" : "#eae5d9";
    ctx.fillRect(0, y, 64, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

function makeManuscriptCoverTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const bg = ctx.createLinearGradient(0, 0, 512, 680);
  bg.addColorStop(0, "#142342");
  bg.addColorStop(1, "#0b1427");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 680);

  // Double gold foil border
  ctx.strokeStyle = "#d9a944";
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, 448, 616);
  ctx.strokeStyle = "rgba(217, 169, 68, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(46, 46, 420, 588);

  // Corner ornamental ticks
  ctx.fillStyle = "#e3b856";
  for (const [cx, cy] of [[46, 46], [466, 46], [46, 634], [466, 634]]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Academic medallion emblem
  ctx.beginPath();
  ctx.arc(256, 152, 42, 0, Math.PI * 2);
  ctx.strokeStyle = "#e3b856";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 152, 31, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(227, 184, 86, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#e3b856";
  ctx.beginPath();
  ctx.moveTo(256, 130);
  ctx.lineTo(270, 152);
  ctx.lineTo(256, 174);
  ctx.lineTo(242, 152);
  ctx.closePath();
  ctx.fill();

  // Embossed academic title lines
  ctx.fillStyle = "#f2d282";
  ctx.fillRect(108, 240, 296, 13);
  ctx.fillStyle = "rgba(242, 210, 130, 0.84)";
  ctx.fillRect(142, 272, 228, 9);
  ctx.fillStyle = "rgba(242, 210, 130, 0.52)";
  ctx.fillRect(174, 300, 164, 6);

  // Action Blue + Emerald editorial rule
  ctx.fillStyle = "#2997ff";
  ctx.fillRect(194, 344, 58, 4);
  ctx.fillStyle = "#00c896";
  ctx.fillRect(260, 344, 58, 4);

  // Lower university metadata block
  ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
  ctx.fillRect(156, 512, 200, 6);
  ctx.fillStyle = "rgba(255, 255, 255, 0.30)";
  ctx.fillRect(188, 534, 136, 5);
  ctx.fillStyle = "#e3b856";
  ctx.fillRect(208, 566, 96, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSamplePageTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 340);

  // Emerald top header accent
  ctx.fillStyle = "#00a87e";
  ctx.fillRect(28, 28, 200, 10);

  // Simulated RTL Arabic headings & text blocks
  ctx.fillStyle = "#1d1d1f";
  ctx.fillRect(72, 62, 156, 10);
  ctx.fillStyle = "#515158";
  ctx.fillRect(102, 82, 126, 7);

  ctx.fillStyle = "#cbd5e1";
  for (let i = 0; i < 8; i += 1) {
    const w = i % 3 === 2 ? 120 : 188;
    ctx.fillRect(228 - w, 114 + i * 20, w, 6);
  }

  // Small blue verification badge bottom-left
  ctx.fillStyle = "#e8f1fd";
  ctx.fillRect(28, 286, 72, 24);
  ctx.fillStyle = "#0071e3";
  ctx.fillRect(38, 295, 52, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function tagPart(group, partId) {
  group.name = partId;
  group.userData.partId = partId;
  group.traverse((child) => {
    child.userData.partId = partId;
  });
}

export function createResearcherWorkbenchModel(THREE) {
  const root = new THREE.Group();
  root.name = "bahthi-researcher-workbench";

  const linenBump = makeLinenBumpTexture(THREE, 7, 7);
  const pageEdgesTex = makePageEdgesTexture(THREE);
  const coverArtTex = makeManuscriptCoverTexture(THREE);
  const samplePageTex = makeSamplePageTexture(THREE);

  // Physically-based materials
  const coverMat = new THREE.MeshPhysicalMaterial({
    color: 0x152544,
    roughness: 0.6,
    metalness: 0.08,
    clearcoat: 0.16,
    clearcoatRoughness: 0.4,
    bumpMap: linenBump,
    bumpScale: 0.009,
  });

  const coverTopMat = new THREE.MeshPhysicalMaterial({
    map: coverArtTex,
    roughness: 0.54,
    metalness: 0.12,
    clearcoat: 0.2,
    clearcoatRoughness: 0.36,
    bumpMap: linenBump,
    bumpScale: 0.007,
  });

  const pageMat = new THREE.MeshStandardMaterial({
    color: 0xf7f5ef,
    map: pageEdgesTex,
    roughness: 0.86,
    metalness: 0.02,
  });

  const sampleTopMat = new THREE.MeshStandardMaterial({
    map: samplePageTex,
    roughness: 0.72,
    metalness: 0.03,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe2b03b,
    roughness: 0.24,
    metalness: 0.78,
  });

  const emeraldMat = new THREE.MeshStandardMaterial({
    color: 0x00c896,
    roughness: 0.36,
    metalness: 0.18,
  });

  const blueLacquerMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f56b3,
    roughness: 0.22,
    metalness: 0.18,
    clearcoat: 0.72,
    clearcoatRoughness: 0.16,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    color: 0x4b2e20,
    roughness: 0.56,
    metalness: 0.06,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a64a,
    roughness: 0.28,
    metalness: 0.82,
  });

  const rubberPadMat = new THREE.MeshStandardMaterial({
    color: 0x1e2430,
    roughness: 0.85,
    metalness: 0.05,
  });

  // -------------------------------------------------------------------------
  // 1. Bound Graduation Thesis Manuscript (RTL right-side spine)
  // -------------------------------------------------------------------------
  const thesisGroup = new THREE.Group();
  const thesisBasePos = new THREE.Vector3(0.28, -0.26, -0.04);
  thesisGroup.position.copy(thesisBasePos);
  thesisGroup.rotation.set(0.05, -0.24, 0.02);
  root.add(thesisGroup);

  const bookW = 1.66;
  const bookD = 2.16;
  const boardH = 0.05;
  const pagesH = 0.30;

  const boardGeo = new THREE.BoxGeometry(bookW, boardH, bookD);
  const bottomBoard = new THREE.Mesh(boardGeo, coverMat);
  bottomBoard.position.y = -pagesH / 2 - boardH / 2;
  thesisGroup.add(bottomBoard);

  const pageBlock = new THREE.Mesh(
    new THREE.BoxGeometry(bookW - 0.08, pagesH, bookD - 0.08),
    pageMat,
  );
  pageBlock.position.set(0.02, 0, 0);
  thesisGroup.add(pageBlock);

  const topBoard = new THREE.Mesh(boardGeo, [coverMat, coverMat, coverTopMat, coverMat, coverMat, coverMat]);
  topBoard.position.y = pagesH / 2 + boardH / 2;
  thesisGroup.add(topBoard);

  const spineR = (pagesH + boardH * 2) / 2;
  const spineGeo = new THREE.CylinderGeometry(spineR, spineR, bookD, 24, 1, false, 0, Math.PI);
  spineGeo.rotateX(Math.PI / 2);
  const spineMesh = new THREE.Mesh(spineGeo, coverMat);
  spineMesh.position.set(bookW / 2 - 0.02, 0, 0);
  thesisGroup.add(spineMesh);

  const bandGeo = new THREE.CylinderGeometry(spineR + 0.006, spineR + 0.006, 0.04, 20, 1, false, 0, Math.PI);
  bandGeo.rotateX(Math.PI / 2);
  for (const zOff of [-0.72, 0, 0.72]) {
    const band = new THREE.Mesh(bandGeo, goldMat);
    band.position.set(bookW / 2 - 0.02, 0, zOff);
    thesisGroup.add(band);
  }

  // Emerald ribbon bookmark
  const ribbonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14, 0.01, bookD / 2 - 0.14),
    new THREE.Vector3(-0.18, -0.04, bookD / 2 + 0.12),
    new THREE.Vector3(-0.24, -0.20, bookD / 2 + 0.28),
    new THREE.Vector3(-0.20, -0.34, bookD / 2 + 0.40),
  ]);
  const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 20, 0.026, 6, false);
  ribbonGeo.scale(1.6, 0.34, 1);
  thesisGroup.add(new THREE.Mesh(ribbonGeo, emeraldMat));
  tagPart(thesisGroup, "thesis-manuscript");

  // -------------------------------------------------------------------------
  // 2. 6-Page Free Sample Folio Fan
  // -------------------------------------------------------------------------
  const folioGroup = new THREE.Group();
  const folioBasePos = new THREE.Vector3(-0.92, -0.18, 0.26);
  folioGroup.position.copy(folioBasePos);
  folioGroup.rotation.set(0.08, 0.24, -0.04);
  root.add(folioGroup);

  const sheetGeo = new THREE.BoxGeometry(0.92, 0.014, 1.24);
  for (let i = 0; i < 6; i += 1) {
    const isTop = i === 5;
    const sheetMat = isTop
      ? [pageMat, pageMat, sampleTopMat, pageMat, pageMat, pageMat]
      : new THREE.MeshStandardMaterial({
          color: 0xf0f4fa,
          roughness: 0.78,
          metalness: 0.03,
        });
    const sheet = new THREE.Mesh(sheetGeo, sheetMat);
    sheet.position.set(i * 0.028, i * 0.024, -i * 0.018);
    sheet.rotation.y = (i - 2.5) * 0.045;
    folioGroup.add(sheet);
  }
  tagPart(folioGroup, "six-page-folio");

  // -------------------------------------------------------------------------
  // 3. Turned Academic Fountain Pen (LatheGeometry barrel + gold split nib)
  // -------------------------------------------------------------------------
  const penGroup = new THREE.Group();
  const penBasePos = new THREE.Vector3(0.18, 0.14, 0.44);
  penGroup.position.copy(penBasePos);
  penGroup.rotation.set(0.04, 0.62, Math.PI / 2);
  root.add(penGroup);

  const barrelProfile = [
    new THREE.Vector2(0.005, -0.82),
    new THREE.Vector2(0.052, -0.78),
    new THREE.Vector2(0.068, -0.58),
    new THREE.Vector2(0.072, 0.18),
    new THREE.Vector2(0.064, 0.36),
    new THREE.Vector2(0.046, 0.56),
    new THREE.Vector2(0.038, 0.60),
  ];
  const barrelGeo = new THREE.LatheGeometry(barrelProfile, 24);
  penGroup.add(new THREE.Mesh(barrelGeo, blueLacquerMat));

  // Brass cap rings
  const ringGeo = new THREE.TorusGeometry(0.073, 0.009, 10, 24);
  ringGeo.rotateX(Math.PI / 2);
  const ring1 = new THREE.Mesh(ringGeo, goldMat);
  ring1.position.y = 0.22;
  penGroup.add(ring1);

  const ring2 = new THREE.Mesh(ringGeo, goldMat);
  ring2.position.y = -0.68;
  ring2.scale.setScalar(0.84);
  penGroup.add(ring2);

  // Gold nib (beveled diamond cone)
  const nibShape = new THREE.Shape();
  nibShape.moveTo(0, 0);
  nibShape.lineTo(0.034, 0.08);
  nibShape.lineTo(0.016, 0.22);
  nibShape.lineTo(0, 0.28);
  nibShape.lineTo(-0.016, 0.22);
  nibShape.lineTo(-0.034, 0.08);
  nibShape.closePath();

  const nibGeo = new THREE.ExtrudeGeometry(nibShape, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  nibGeo.translate(0, 0.58, -0.006);
  penGroup.add(new THREE.Mesh(nibGeo, goldMat));

  // Pocket clip
  const clipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.064, -0.72, 0),
    new THREE.Vector3(0.102, -0.62, 0),
    new THREE.Vector3(0.098, -0.22, 0),
    new THREE.Vector3(0.082, -0.14, 0),
  ]);
  const clipGeo = new THREE.TubeGeometry(clipCurve, 14, 0.011, 6, false);
  penGroup.add(new THREE.Mesh(clipGeo, goldMat));
  tagPart(penGroup, "academic-fountain-pen");

  // -------------------------------------------------------------------------
  // 4. Verification Seal Stamp (Walnut handle + brass die + emerald wax seal)
  // -------------------------------------------------------------------------
  const stampGroup = new THREE.Group();
  const stampBasePos = new THREE.Vector3(-0.96, 0.24, -0.52);
  stampGroup.position.copy(stampBasePos);
  stampGroup.rotation.set(0.06, -0.2, -0.05);
  root.add(stampGroup);

  const handleProfile = [
    new THREE.Vector2(0.004, 0.68),
    new THREE.Vector2(0.13, 0.64),
    new THREE.Vector2(0.16, 0.54),
    new THREE.Vector2(0.12, 0.36),
    new THREE.Vector2(0.075, 0.22),
    new THREE.Vector2(0.085, 0.12),
    new THREE.Vector2(0.13, 0.05),
  ];
  stampGroup.add(new THREE.Mesh(new THREE.LatheGeometry(handleProfile, 26), walnutMat));

  // Brass die collar & stamp base
  const dieBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.07, 28), brassMat);
  dieBase.position.y = 0.02;
  stampGroup.add(dieBase);

  const diePad = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.025, 28), rubberPadMat);
  diePad.position.y = -0.025;
  stampGroup.add(diePad);

  // Emerald & gold approval medallion resting beside the stamp
  const sealDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.03, 24), emeraldMat);
  sealDisc.position.set(0.32, -0.02, 0.22);
  stampGroup.add(sealDisc);

  const sealRim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 10, 24), goldMat);
  sealRim.rotateX(Math.PI / 2);
  sealRim.position.set(0.32, 0.0, 0.22);
  stampGroup.add(sealRim);
  tagPart(stampGroup, "verification-seal-stamp");

  // Framing pose
  root.rotation.set(0.36, -0.22, 0.02);

  // Explode offsets for interactive part inspection
  const parts = [
    { id: "thesis-manuscript", group: thesisGroup, base: thesisBasePos, offset: new THREE.Vector3(0.42, -0.18, -0.22) },
    { id: "six-page-folio", group: folioGroup, base: folioBasePos, offset: new THREE.Vector3(-0.46, 0.08, 0.28) },
    { id: "academic-fountain-pen", group: penGroup, base: penBasePos, offset: new THREE.Vector3(0.24, 0.56, 0.34) },
    { id: "verification-seal-stamp", group: stampGroup, base: stampBasePos, offset: new THREE.Vector3(-0.34, 0.44, -0.34) },
  ];

  return {
    root,
    parts,
    dispose() {
      linenBump?.dispose();
      pageEdgesTex?.dispose();
      coverArtTex?.dispose();
      samplePageTex?.dispose();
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

export function mountResearcherWorkbench3D(container, { onReady, onFail, onSelectPart } = {}) {
  if (!container) return { setExploded() {}, destroy() {} };

  let destroyed = false;
  let rafId = 0;
  let renderer = null;
  let scene = null;
  let camera = null;
  let model = null;
  let raycaster = null;
  let pointerVec = null;
  let io = null;
  let ro = null;
  let visible = true;

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  let exploded = false;
  let explodeProgress = 0;
  let targetRotY = -0.22;
  let targetRotX = 0.36;
  let currentRotY = targetRotY;
  let currentRotX = targetRotX;
  let dragging = false;
  let dragDistance = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;

  const applyExplode = (amount) => {
    if (!model) return;
    for (const part of model.parts) {
      part.group.position.set(
        part.base.x + part.offset.x * amount,
        part.base.y + part.offset.y * amount,
        part.base.z + part.offset.z * amount,
      );
    }
  };

  const renderOnce = () => {
    if (renderer && scene && camera) renderer.render(scene, camera);
  };

  const onPointerMove = (e) => {
    if (reducedMotion) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (dragging) {
      const dx = (e.clientX - lastPointerX) / rect.width;
      const dy = (e.clientY - lastPointerY) / rect.height;
      dragDistance += Math.abs(e.clientX - lastPointerX) + Math.abs(e.clientY - lastPointerY);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      targetRotY = Math.max(-1.15, Math.min(0.75, targetRotY + dx * 2.4));
      targetRotX = Math.max(0.10, Math.min(0.82, targetRotX + dy * 1.4));
      return;
    }
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = -0.22 + nx * 0.22;
    targetRotX = 0.36 + ny * 0.12;
  };

  const onPointerDown = (e) => {
    if (e.target?.closest?.("button")) return;
    dragging = true;
    dragDistance = 0;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  };

  const onPointerUp = (e) => {
    const wasClick = dragging && dragDistance < 8;
    dragging = false;
    if (!wasClick || !raycaster || !camera || !model || !pointerVec) return;
    if (e.target?.closest?.("button")) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerVec, camera);
    const hits = raycaster.intersectObjects(model.root.children, true);
    const partId = hits[0]?.object?.userData?.partId;
    if (partId && PART_LABELS_AR[partId]) {
      onSelectPart?.(PART_LABELS_AR[partId], partId);
    }
  };

  const onPointerLeave = () => {
    dragging = false;
    targetRotY = -0.22;
    targetRotX = 0.36;
  };

  (async () => {
    try {
      const THREE = await import(THREE_CDN);
      if (destroyed) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
      camera.position.set(0.08, 1.85, 5.75);
      camera.lookAt(-0.10, -0.05, 0);

      raycaster = new THREE.Raycaster();
      pointerVec = new THREE.Vector2();

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = "stage-3d-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");

      // Studio 3-point academic lighting
      scene.add(new THREE.HemisphereLight(0xe0ecff, 0x162238, 1.0));

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
      keyLight.position.set(3.4, 5.2, 4.0);
      scene.add(keyLight);

      const goldRim = new THREE.DirectionalLight(0xf6c968, 1.2);
      goldRim.position.set(-3.4, 2.6, -2.4);
      scene.add(goldRim);

      const emeraldFill = new THREE.PointLight(0x00c896, 0.9, 9);
      emeraldFill.position.set(-2.4, -0.2, 2.4);
      scene.add(emeraldFill);

      model = createResearcherWorkbenchModel(THREE);
      scene.add(model.root);

      const resize = () => {
        if (!renderer || !camera || destroyed) return;
        const w = Math.max(220, container.clientWidth || 360);
        const h = Math.max(200, container.clientHeight || 260);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        renderOnce();
      };

      container.prepend(renderer.domElement);
      resize();
      renderOnce();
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
          { threshold: 0.05 },
        );
        io.observe(container);
      }

      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, { passive: true });

      if (reducedMotion) {
        applyExplode(exploded ? 1 : 0);
        renderOnce();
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

        const targetExplode = exploded ? 1 : 0;
        explodeProgress += (targetExplode - explodeProgress) * 0.1;
        applyExplode(explodeProgress);

        model.root.rotation.y = currentRotY + Math.sin(t * 0.55) * 0.05;
        model.root.rotation.x = currentRotX + Math.cos(t * 0.45) * 0.02;
        model.root.position.y = Math.sin(t * 1.0) * 0.035;

        renderOnce();
      };
      rafId = requestAnimationFrame(tick);
    } catch {
      onFail?.();
    }
  })();

  return {
    setExploded(next) {
      exploded = Boolean(next);
      if (reducedMotion) {
        explodeProgress = exploded ? 1 : 0;
        applyExplode(explodeProgress);
        renderOnce();
      }
    },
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
      scene = null;
      camera = null;
    },
  };
}
