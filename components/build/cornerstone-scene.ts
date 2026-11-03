import * as THREE from "three";

const INK = 0x14110f;

function smooth(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function easeOut(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return 1 - (1 - x) ** 3;
}

function stoneGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.32, -0.32);
  shape.lineTo(0.32, -0.32);
  shape.lineTo(0.32, -0.05);
  shape.lineTo(-0.05, 0.32);
  shape.lineTo(-0.32, 0.32);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.028,
    bevelSegments: 2,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0.21, 0);
  geometry.computeVertexNormals();
  return geometry;
}

function studioEnv(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x161311);
  const plane = new THREE.PlaneGeometry(6, 4);
  const place = (color: number, x: number, y: number, z: number, rotY = 0) => {
    const mesh = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    room.add(mesh);
  };
  place(0x3a342c, -3, 2.2, -2, 0.4);
  place(0xd9893b, 2.4, 0.4, -2, -0.6);
  place(0xc8c2b8, -1.2, 2.6, 2.8, Math.PI);
  const target = pmrem.fromScene(room, 0.02);
  plane.dispose();
  room.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      if (object.material instanceof THREE.Material) object.material.dispose();
    }
  });
  pmrem.dispose();
  return target.texture;
}

export function mountCornerstone(canvas: HTMLCanvasElement, onReady: () => void) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(INK, 5.5, 14);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  const look = new THREE.Vector3(0.15, 0.32, 0.1);
  const base = new THREE.Vector3(1.7, 2.05, 4.9);
  camera.position.copy(base);

  const env = studioEnv(renderer);
  scene.environment = env;

  scene.add(new THREE.AmbientLight(0x2a241e, 0.35));
  const key = new THREE.DirectionalLight(0xfff4e8, 1.35);
  key.position.set(4.2, 2.8, 1.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 16;
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  key.shadow.bias = -0.0004;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9eb0c4, 0.35);
  fill.position.set(-4, 2, 2);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffe2c2, 0.7);
  rim.position.set(-2, 3, -4);
  scene.add(rim);
  const coreLight = new THREE.PointLight(0xd9893b, 0, 1.5, 2);
  scene.add(coreLight);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(7, 48),
    new THREE.MeshStandardMaterial({ color: 0x100e0c, roughness: 1, metalness: 0 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.01;
  floor.receiveShadow = true;
  scene.add(floor);

  const blockGeo = new THREE.BoxGeometry(0.46, 0.28, 0.46);
  const blockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, metalness: 0.02 });
  const cols = 8;
  const rows = 5;
  const blocks = new THREE.InstancedMesh(blockGeo, blockMat, cols * rows);
  blocks.castShadow = false;
  blocks.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  const gap = { r: 1, c: 3 };
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const index = r * cols + c;
      const hole = r === gap.r && c === gap.c;
      dummy.position.set((c - 3.2) * 0.74, 0.14, (r - 1.6) * 0.74);
      dummy.scale.setScalar(hole ? 0.001 : 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      blocks.setMatrixAt(index, dummy.matrix);
      const shade = 0.28 - r * 0.035;
      tint.setRGB(shade, shade * 0.93, shade * 0.86);
      blocks.setColorAt(index, tint);
    }
  }
  blocks.instanceMatrix.needsUpdate = true;
  if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
  scene.add(blocks);

  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x2a261f, roughness: 0.78, metalness: 0.08 });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 1.25), plinthMat);
  slab.position.set(1.05, 0.06, 0.35);
  slab.receiveShadow = true;
  slab.castShadow = true;
  scene.add(slab);
  const wallMat = plinthMat.clone();
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.42, 0.08), wallMat);
  back.position.set(1.05, 0.28, 0.94);
  back.castShadow = true;
  back.receiveShadow = true;
  scene.add(back);
  const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 1.15), wallMat);
  side.position.set(1.86, 0.28, 0.4);
  side.castShadow = true;
  scene.add(side);

  const stoneGeo = stoneGeometry();
  const stoneMat = new THREE.MeshPhysicalMaterial({
    color: 0x3a342e,
    metalness: 0.08,
    roughness: 0.9,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMap: env,
    envMapIntensity: 0.2,
    emissive: new THREE.Color(0xd9893b),
    emissiveIntensity: 0,
  });
  const stone = new THREE.Mesh(stoneGeo, stoneMat);
  stone.castShadow = true;
  stone.receiveShadow = true;
  scene.add(stone);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(stoneGeo, 18),
    new THREE.LineBasicMaterial({ color: 0xe7a15a, transparent: true, opacity: 0 }),
  );
  stone.add(edges);

  const start = new THREE.Vector3((gap.c - 3.2) * 0.74, 0.22, (gap.r - 1.6) * 0.74);
  const end = new THREE.Vector3(0.42, 0.3, 0.2);
  stone.scale.setScalar(0.78);
  stone.position.copy(start);

  const pointer = new THREE.Vector2();
  const onPointer = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1));
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  let onScreen = true;
  let visible = true;
  let running = true;
  let raf = 0;
  let disposed = false;
  let ready = false;
  const clock = new THREE.Clock();
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting === true;
    sync();
  });

  const resize = () => {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
  };

  const render = () => {
    const time = clock.getElapsedTime();
    const cut = smooth(time / 1.05);
    const lift = smooth((time - 0.85) / 1.15);
    const travel = easeOut((time - 1.7) / 1.45);
    const settled = time > 3.5;
    stoneMat.roughness = 0.86 - cut * 0.64;
    stoneMat.metalness = 0.08 + cut * 0.18;
    stoneMat.envMapIntensity = 0.15 + cut * 0.55;
    stoneMat.emissiveIntensity = cut * 0.16;
    stoneMat.color.set(cut > 0.85 ? 0x161311 : 0x4a453f);
    const edgeMat = edges.material;
    if (edgeMat instanceof THREE.LineBasicMaterial) edgeMat.opacity = cut * 0.85;

    const raised = start.clone().lerp(new THREE.Vector3(start.x, 1.05, start.z), lift);
    stone.position.copy(raised).lerp(end, travel);
    if (settled) stone.position.y = end.y + Math.sin(time * 0.7) * 0.018;
    stone.rotation.y = 0.55;

    coreLight.intensity = cut * 2.4 + (settled ? 1.6 + Math.sin(time * 0.8) * 0.35 : 0);
    coreLight.position.set(stone.position.x + pointer.x * 0.22, stone.position.y + 0.15, stone.position.z + pointer.y * 0.12);

    camera.position.set(base.x + pointer.x * 0.16, base.y + pointer.y * 0.08, base.z);
    camera.lookAt(look);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
  };

  const schedule = () => {
    if (disposed || raf || !running) return;
    raf = requestAnimationFrame(function tick() {
      raf = 0;
      if (disposed || !running) return;
      render();
      schedule();
    });
  };
  const sync = () => {
    running = onScreen && visible;
    if (running) schedule();
  };
  const onVisibility = () => {
    visible = !document.hidden;
    sync();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const resizeObserver = new ResizeObserver(() => resize());
  resize();
  resizeObserver.observe(canvas.parentElement ?? canvas);
  observer.observe(canvas);
  schedule();

  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointer);
    blockGeo.dispose();
    blockMat.dispose();
    stoneGeo.dispose();
    stoneMat.dispose();
    if (edges.material instanceof THREE.Material) edges.material.dispose();
    edges.geometry.dispose();
    floor.geometry.dispose();
    if (floor.material instanceof THREE.Material) floor.material.dispose();
    slab.geometry.dispose();
    plinthMat.dispose();
    wallMat.dispose();
    back.geometry.dispose();
    side.geometry.dispose();
    env.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
