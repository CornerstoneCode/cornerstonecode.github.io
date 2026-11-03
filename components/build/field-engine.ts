import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

export type FieldMode = "system" | "compiler";

const INK = 0x0c0a09;

type Vec = { x: number; y: number; z: number };

function fade(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function hash2(ix: number, iy: number) {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function noise2(x: number, y: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const xf = x - x0;
  const yf = y - y0;
  const u = fade(xf);
  const v = fade(yf);
  const a = hash2(x0, y0);
  const b = hash2(x0 + 1, y0);
  const c = hash2(x0, y0 + 1);
  const d = hash2(x0 + 1, y0 + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function curl(x: number, y: number) {
  const e = 0.18;
  const dx = (noise2(x, y + e) - noise2(x, y - e)) / (2 * e);
  const dy = (noise2(x + e, y) - noise2(x - e, y)) / (2 * e);
  return { x: dx, y: -dy };
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smooth(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function pushLine(out: Vec[], x1: number, y1: number, x2: number, y2: number, steps: number) {
  for (let i = 0; i < steps; i += 1) {
    const t = steps === 1 ? 0 : i / (steps - 1);
    out.push({ x: lerp(x1, x2, t), y: lerp(y1, y2, t), z: 0 });
  }
}

function pushArc(out: Vec[], cx: number, cy: number, radius: number, a0: number, a1: number, steps: number) {
  for (let i = 0; i < steps; i += 1) {
    const t = steps === 1 ? 0 : i / (steps - 1);
    const a = lerp(a0, a1, t);
    out.push({ x: cx + Math.cos(a) * radius, y: cy + Math.sin(a) * radius, z: 0 });
  }
}

function roundRect(x: number, y: number, w: number, h: number, r: number): Vec[] {
  const radius = Math.min(r, w / 2, h / 2);
  const out: Vec[] = [];
  pushLine(out, x + radius, y, x + w - radius, y, 18);
  pushArc(out, x + w - radius, y + radius, radius, -Math.PI / 2, 0, 6);
  pushLine(out, x + w, y + radius, x + w, y + h - radius, 22);
  pushArc(out, x + w - radius, y + h - radius, radius, 0, Math.PI / 2, 6);
  pushLine(out, x + w - radius, y + h, x + radius, y + h, 18);
  pushArc(out, x + radius, y + h - radius, radius, Math.PI / 2, Math.PI, 6);
  pushLine(out, x, y + h - radius, x, y + radius, 22);
  pushArc(out, x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, 6);
  return out;
}

function cubic(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, steps: number): Vec[] {
  const out: Vec[] = [];
  for (let i = 0; i < steps; i += 1) {
    const t = i / (steps - 1);
    const u = 1 - t;
    out.push({
      x: u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
      y: u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
      z: 0.05,
    });
  }
  return out;
}

function appPaths(): Vec[][] {
  const frame = roundRect(-0.15, -1.85, 3.55, 3.7, 0.22);
  const top = pushMany(0.35, 1.45, 3.05, 1.45, 16);
  const nav = pushMany(0.28, -1.32, 0.28, 1.18, 24);
  const markYs = [0.92, 0.46, 0, -0.46, -0.92];
  const marks = markYs.map((y) => pushMany(0.16, y, 0.4, y, 6));
  const hero = roundRect(0.62, 0.15, 2.55, 1.15, 0.1);
  const panelA = roundRect(0.62, -1.55, 1.15, 1.4, 0.1);
  const panelB = roundRect(1.95, -1.55, 1.22, 1.4, 0.1);
  const data = cubic(0.28, 0.22, 0.9, 0.38, 1.45, 0.7, 2.4, 0.72, 32);
  return [frame, top, nav, ...marks, hero, panelA, panelB, data];
}

function pushMany(x1: number, y1: number, x2: number, y2: number, steps: number) {
  const out: Vec[] = [];
  pushLine(out, x1, y1, x2, y2, steps);
  return out;
}

const PATH_SHIFT_X = 1.28;

function sample(path: Vec[], t: number, wrap = true): Vec {
  const wrapped = wrap ? ((t % 1) + 1) % 1 : Math.min(1, Math.max(0, t));
  const index = wrapped * (path.length - 1);
  const i = Math.floor(index);
  const f = index - i;
  const a = path[i] ?? path[0];
  const b = path[Math.min(path.length - 1, i + 1)] ?? a;
  return {
    x: lerp(a?.x ?? 0, b?.x ?? 0, f) + PATH_SHIFT_X,
    y: lerp(a?.y ?? 0, b?.y ?? 0, f),
    z: lerp(a?.z ?? 0, b?.z ?? 0, f),
  };
}

const RIBBON_VERT = `
attribute vec4 color;
varying vec4 vColor;
void main() {
  vColor = color;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const RIBBON_FRAG = `
varying vec4 vColor;
void main() {
  gl_FragColor = vColor;
}
`;

const GLYPH_VERT = `
attribute vec4 color;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  vColor = color;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const GLYPH_FRAG = `
uniform sampler2D uMap;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  float ink = texture2D(uMap, vUv).r;
  float body = smoothstep(0.25, 0.8, ink);
  gl_FragColor = vec4(vColor.rgb * body, vColor.a * body);
}
`;

function makeGlyphTexture() {
  const canvas = document.createElement("canvas");
  const cols = 8;
  const rows = 8;
  const cell = 64;
  canvas.width = cols * cell;
  canvas.height = rows * cell;
  const ctx = canvas.getContext("2d");
  const glyphs = "abcdefghijklmnopqrstuvwxyz0123456789{}[]();:=/<>_+-.";
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff6ea";
    ctx.font = "500 40px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < glyphs.length; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      ctx.fillText(glyphs[i] ?? "", col * cell + cell / 2, row * cell + cell / 2 + 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return { texture, glyphs, cols };
}

const CODE = ["function shape() {", "  return frame", "    .rail(nav)", "    .panels(3)", "    .flow(path)", "}"];

export function mountField(
  canvas: HTMLCanvasElement,
  options: {
    mode: FieldMode;
    scrollRef: { current: number };
    onReady: () => void;
  },
) {
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  const ribbonCount = options.mode === "compiler" ? (mobile ? 18 : 64) : mobile ? 28 : 96;
  const trail = mobile ? 12 : 28;
  const glyphCount = options.mode === "compiler" ? (mobile ? 90 : 220) : 0;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: mobile ? false : true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(INK, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const dpr = Math.min(mobile ? 1.35 : 1.6, window.devicePixelRatio || 1);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  scene.fog = new THREE.FogExp2(INK, 0.065);

  let pmrem: THREE.PMREMGenerator | null = null;
  let env: THREE.Texture | null = null;
  if (options.mode === "compiler") {
    pmrem = new THREE.PMREMGenerator(renderer);
    env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
  }

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const look = new THREE.Vector3(1.15, 0, 0);
  camera.position.set(-0.55, 0.22, 8.6);

  scene.add(new THREE.AmbientLight(0x2a241e, 0.55));
  const rim = new THREE.DirectionalLight(0xfff4e8, 2.4);
  rim.position.set(-5, 4, 6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x88a0c0, 0.35);
  fill.position.set(4, -2, 3);
  scene.add(fill);
  const amberLight = new THREE.PointLight(0xd9893b, 6, 9);
  amberLight.position.set(2.2, -0.4, 1.4);
  scene.add(amberLight);

  const paths = appPaths();
  type Ribbon = {
    head: Vec;
    flow: Vec[];
    path: number;
    phase: number;
    span: number;
    closed: boolean;
    pulse: boolean;
    ambient: boolean;
    speed: number;
    width: number;
    hot: number;
    depth: number;
  };
  const slots: { path: number; phase: number; span: number; closed: boolean; pulse: boolean }[] = [];
  const addSlots = (path: number, count: number, span: number, closed: boolean, pulse = false) => {
    for (let i = 0; i < count; i += 1) {
      slots.push({ path, phase: count === 1 ? 0 : i / count, span, closed, pulse });
    }
  };
  addSlots(0, 4, 0.28, true);
  addSlots(1, 1, 1, false);
  addSlots(2, 1, 1, false);
  for (let mark = 0; mark < 5; mark += 1) addSlots(3 + mark, 1, 1, false);
  addSlots(8, 3, 0.38, true);
  addSlots(9, 2, 0.55, true);
  addSlots(10, 2, 0.55, true);
  addSlots(11, 1, 1, false, true);
  const ribbons: Ribbon[] = [];
  for (let i = 0; i < ribbonCount; i += 1) {
    const slot = slots[i];
    const depth = (hash2(i, 3) - 0.5) * 1.6;
    const head = {
      x: -3.2 + hash2(i, 1) * 7.2,
      y: (hash2(i, 2) - 0.5) * 4.4,
      z: depth,
    };
    ribbons.push({
      head,
      flow: Array.from({ length: trail }, () => ({ ...head })),
      path: slot?.path ?? i % paths.length,
      phase: slot?.phase ?? hash2(i, 4),
      span: slot?.span ?? 0.18,
      closed: slot?.closed ?? true,
      pulse: slot?.pulse ?? false,
      ambient: !slot,
      speed: 0.05 + hash2(i, 5) * 0.12,
      width: 0.006 + hash2(i, 6) * 0.01,
      hot: hash2(i, 7),
      depth,
    });
  }

  const seg = trail - 1;
  const vertCount = ribbonCount * seg * 6;
  const positions = new Float32Array(vertCount * 3);
  const colors = new Float32Array(vertCount * 4);
  const ribbonGeometry = new THREE.BufferGeometry();
  ribbonGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  ribbonGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 4));
  const ribbonMaterial = new THREE.ShaderMaterial({
    vertexShader: RIBBON_VERT,
    fragmentShader: RIBBON_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ribbonMesh = new THREE.Mesh(ribbonGeometry, ribbonMaterial);
  ribbonMesh.frustumCulled = false;
  scene.add(ribbonMesh);

  const specks = new THREE.BufferGeometry();
  const speckCount = mobile ? 80 : 180;
  const speckPos = new Float32Array(speckCount * 3);
  for (let i = 0; i < speckCount; i += 1) {
    speckPos[i * 3] = -4 + hash2(i, 9) * 8;
    speckPos[i * 3 + 1] = (hash2(i, 10) - 0.5) * 5;
    speckPos[i * 3 + 2] = (hash2(i, 11) - 0.5) * 2;
  }
  specks.setAttribute("position", new THREE.BufferAttribute(speckPos, 3));
  const speckMaterial = new THREE.PointsMaterial({
    color: 0xf0d2a4,
    size: mobile ? 0.015 : 0.02,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  scene.add(new THREE.Points(specks, speckMaterial));

  const nodeGeometry = new THREE.SphereGeometry(0.046, 16, 16);
  const nodeMaterial = new THREE.MeshBasicMaterial({
    color: 0xfff6ea,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  if (options.mode === "system") {
    const nodePoints = [
      { x: -0.15 + PATH_SHIFT_X, y: 1.85 },
      { x: 3.4 + PATH_SHIFT_X, y: 1.85 },
      { x: 3.4 + PATH_SHIFT_X, y: -1.85 },
      { x: -0.15 + PATH_SHIFT_X, y: -1.85 },
    ];
    for (const point of nodePoints) {
      const mesh = new THREE.Mesh(nodeGeometry, nodeMaterial);
      mesh.position.set(point.x, point.y, 0.04);
      scene.add(mesh);
    }
  }

  let core: THREE.Mesh | null = null;
  let coreSeam: THREE.LineSegments | null = null;
  if (options.mode === "compiler") {
    core = new THREE.Mesh(
      new RoundedBoxGeometry(1.25, 2.35, 0.78, 8, 0.16),
      new THREE.MeshPhysicalMaterial({
        color: 0x161311,
        metalness: 0.25,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        envMap: env ?? undefined,
        envMapIntensity: 1.25,
        emissive: new THREE.Color(0x3a2414),
        emissiveIntensity: 0.18,
      }),
    );
    core.position.set(1.7, 0, 0);
    scene.add(core);
    const edges = new THREE.EdgesGeometry(core.geometry, 28);
    coreSeam = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: 0xe7a15a, transparent: true, opacity: 0.85 }),
    );
    core.add(coreSeam);
  }

  const glyphAtlas = makeGlyphTexture();
  const glyphs: { ch: number; col: number; row: number; x: number; y: number; z: number }[] = [];
  if (options.mode === "compiler") {
    CODE.forEach((line, row) => {
      for (let col = 0; col < line.length && glyphs.length < glyphCount; col += 1) {
        const ch = glyphAtlas.glyphs.indexOf(line[col] ?? " ");
        glyphs.push({
          ch: ch < 0 ? 0 : ch,
          col,
          row,
          x: -2 + hash2(glyphs.length, 2) * 6,
          y: (hash2(glyphs.length, 3) - 0.5) * 3,
          z: (hash2(glyphs.length, 4) - 0.5) * 0.8,
        });
      }
    });
    while (glyphs.length < glyphCount) {
      const i = glyphs.length;
      glyphs.push({
        ch: Math.floor(hash2(i, 8) * 20),
        col: i % 18,
        row: 6 + Math.floor(i / 18) % 3,
        x: -2 + hash2(i, 2) * 6,
        y: (hash2(i, 3) - 0.5) * 3,
        z: 0,
      });
    }
  }
  const glyphPositions = new Float32Array(Math.max(1, glyphs.length) * 6 * 3);
  const glyphColors = new Float32Array(Math.max(1, glyphs.length) * 6 * 4);
  const glyphUvs = new Float32Array(Math.max(1, glyphs.length) * 6 * 2);
  const glyphGeometry = new THREE.BufferGeometry();
  glyphGeometry.setAttribute("position", new THREE.BufferAttribute(glyphPositions, 3));
  glyphGeometry.setAttribute("color", new THREE.BufferAttribute(glyphColors, 4));
  glyphGeometry.setAttribute("uv", new THREE.BufferAttribute(glyphUvs, 2));
  const glyphMaterial = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: glyphAtlas.texture } },
    vertexShader: GLYPH_VERT,
    fragmentShader: GLYPH_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const glyphMesh = new THREE.Mesh(glyphGeometry, glyphMaterial);
  glyphMesh.frustumCulled = false;
  glyphMesh.visible = options.mode === "compiler";
  scene.add(glyphMesh);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.46, 0.66);
  if (!mobile) composer.addPass(bloom);

  const pointer = new THREE.Vector2(1.4, 0.2);
  const pointerNdc = new THREE.Vector2(0.2, 0);
  let userPointer = false;
  let touching = false;
  const onPointer = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
    userPointer = true;
    touching = event.pointerType === "touch";
    pointerNdc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1));
  };
  const onPointerEnd = () => {
    touching = false;
  };
  window.addEventListener("pointerdown", onPointer, { passive: true });
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("pointerup", onPointerEnd);
  window.addEventListener("pointercancel", onPointerEnd);

  let onScreen = true;
  let tabVisible = true;
  let running = true;
  let raf = 0;
  let disposed = false;
  let readySent = false;
  let form = 0;
  let idle = 0;
  let seenScroll = false;
  let accumulator = 0;
  const clock = new THREE.Clock();
  const ray = new THREE.Vector3();

  const resize = () => {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    const narrow = width < 800;
    renderer.setPixelRatio(Math.min(narrow ? 1.35 : 1.6, window.devicePixelRatio || 1));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    composer.setSize(width, height);
    if (!mobile) bloom.setSize(Math.floor(width * 0.6), Math.floor(height * 0.6));
  };

  const writeRibbons = (amount: number, time: number, presence = 1) => {
    const pos = ribbonGeometry.getAttribute("position") as THREE.BufferAttribute;
    const col = ribbonGeometry.getAttribute("color") as THREE.BufferAttribute;
    let v = 0;
    let c = 0;
    for (const ribbon of ribbons) {
      const path = paths[ribbon.path] ?? paths[0];
      for (let i = 0; i < trail - 1; i += 1) {
        const a = ribbon.flow[i];
        const b = ribbon.flow[i + 1];
        if (!a || !b || !path) continue;
        const alongA = ribbon.phase + (i / Math.max(1, trail - 1)) * ribbon.span;
        const alongB = ribbon.phase + ((i + 1) / Math.max(1, trail - 1)) * ribbon.span;
        const ta = sample(path, alongA, ribbon.closed);
        const tb = sample(path, alongB, ribbon.closed);
        const place = amount > 0.9 ? 1 : amount;
        const ax = lerp(a.x, ta.x, place);
        const ay = lerp(a.y, ta.y, place);
        const az = lerp(a.z, ta.z, place);
        const bx = lerp(b.x, tb.x, place);
        const by = lerp(b.y, tb.y, place);
        const bz = lerp(b.z, tb.z, place);
        const dx = bx - ax;
        const dy = by - ay;
        const len = Math.hypot(dx, dy) || 1;
        const px = -dy / len;
        const py = dx / len;
        const settled = smooth((amount - 0.62) / 0.38);
        const taperA = 1 - i / trail;
        const taperB = 1 - (i + 1) / trail;
        const fadeA = lerp(taperA, 1, settled);
        const fadeB = lerp(taperB, 1, settled);
        const depthDim = lerp(0.45 + 0.55 * (1 - Math.min(1, Math.abs(ribbon.depth) / 1.4)), 1, settled);
        const formedWidth = 0.0085 * (mobile ? 0.85 : 1);
        const wa = lerp(ribbon.width * (0.35 + taperA) * (mobile ? 0.7 : 1), formedWidth, settled);
        const wb = lerp(ribbon.width * (0.35 + taperB) * (mobile ? 0.7 : 1), formedWidth, settled);
        let pulse = 0;
        if (ribbon.pulse) {
          const u = ribbon.phase + (i / Math.max(1, trail - 1)) * ribbon.span;
          const center = (time * 0.22) % 1;
          const delta = Math.abs(u - center);
          pulse = Math.exp(-delta * delta * 70);
        }
        const hot = ribbon.ambient && ribbon.hot > 0.9 && i < 2 ? 0.55 : pulse;
        const r = lerp(0.78, 1, hot);
        const g = lerp(0.42, 0.9, hot);
        const bl = lerp(0.14, 0.62, hot);
        const quad = [
          [ax + px * wa, ay + py * wa, az, fadeA],
          [ax - px * wa, ay - py * wa, az, fadeA],
          [bx + px * wb, by + py * wb, bz, fadeB],
          [ax - px * wa, ay - py * wa, az, fadeA],
          [bx - px * wb, by - py * wb, bz, fadeB],
          [bx + px * wb, by + py * wb, bz, fadeB],
        ];
        for (const vertex of quad) {
          pos.setXYZ(v, vertex[0] ?? 0, vertex[1] ?? 0, vertex[2] ?? 0);
          const stray = Math.hypot((vertex[0] ?? 0) - (i === 0 ? ta.x : tb.x), (vertex[1] ?? 0) - (i === 0 ? ta.y : tb.y));
          const settle = amount < 0.04 || !ribbon.ambient ? 1 : Math.exp(-stray * amount * 2.4);
          const role = ribbon.ambient ? Math.max(0, 1 - amount / 0.72) : 1;
          const loose = (vertex[3] ?? 0) * depthDim * (0.45 + ribbon.hot * 0.4) * settle * role;
          const formed = (vertex[3] ?? 0) * (0.92 + pulse * 0.45);
          const alpha = lerp(loose, formed, ribbon.ambient ? 0 : settled) * presence;
          col.setXYZW(c, r, g, bl, alpha);
          v += 1;
          c += 1;
        }
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
  };

  const writeGlyphs = (amount: number, time: number) => {
    if (glyphs.length === 0) return;
    const pos = glyphGeometry.getAttribute("position") as THREE.BufferAttribute;
    const col = glyphGeometry.getAttribute("color") as THREE.BufferAttribute;
    const uv = glyphGeometry.getAttribute("uv") as THREE.BufferAttribute;
    const cell = 1 / glyphAtlas.cols;
    let v = 0;
    glyphs.forEach((glyph, index) => {
      const curlForce = curl(glyph.x * 0.4 + time * 0.05, glyph.y * 0.4);
      glyph.x += curlForce.x * 0.35 * (1 - amount);
      glyph.y += curlForce.y * 0.35 * (1 - amount);
      const lineX = pointer.x + (glyph.col - 8) * 0.075;
      const lineY = pointer.y + (2.2 - glyph.row) * 0.16;
      const dist = Math.hypot(glyph.x - pointer.x, glyph.y - pointer.y);
      const snap = smooth(1 - dist / 2.4) * (1 - amount);
      const coreAngle = index * 0.35 + time * 0.2;
      const coreX = 1.7 + Math.cos(coreAngle) * 0.7;
      const coreY = Math.sin(index * 0.2) * 1.05;
      let x = lerp(glyph.x, lineX, snap);
      let y = lerp(glyph.y, lineY, snap);
      x = lerp(x, coreX, amount);
      y = lerp(y, coreY, amount);
      const s = 0.034 * (1 - amount * 0.45);
      const corners = [
        [-s, -s],
        [s, -s],
        [s, s],
        [-s, -s],
        [s, s],
        [-s, s],
      ];
      const u0 = (glyph.ch % glyphAtlas.cols) * cell;
      const v0 = 1 - Math.floor(glyph.ch / glyphAtlas.cols) * cell - cell;
      const uvs = [
        [u0, v0],
        [u0 + cell, v0],
        [u0 + cell, v0 + cell],
        [u0, v0],
        [u0 + cell, v0 + cell],
        [u0, v0 + cell],
      ];
      const alpha = 0.85 * (1 - amount * 0.35);
      corners.forEach((corner, cornerIndex) => {
        pos.setXYZ(v, x + (corner[0] ?? 0), y + (corner[1] ?? 0), glyph.z);
        col.setXYZW(v, 1, 0.86, 0.7, alpha);
        const tex = uvs[cornerIndex] ?? [0, 0];
        uv.setXY(v, tex[0] ?? 0, tex[1] ?? 0);
        v += 1;
      });
    });
    pos.needsUpdate = true;
    col.needsUpdate = true;
    uv.needsUpdate = true;
  };

  const render = () => {
    const dt = Math.min(0.05, clock.getDelta());
    if (mobile) {
      accumulator += dt;
      if (accumulator < 0.033) return;
      accumulator = 0;
    }
    const time = clock.elapsedTime;
    const scroll = options.scrollRef.current;
    if (scroll > 0.03) seenScroll = true;
    let target = scroll;
    if (!seenScroll) {
      idle += dt;
      const intro = idle < 2.4 ? 0 : Math.min(1, (idle - 2.4) / 3.8);
      target = Math.max(scroll, intro);
    }
    form += (target - form) * (1 - Math.exp(-2.6 * dt));
    const amount = smooth(form);

    const auto = mobile ? !touching : !userPointer;
    if (auto) pointerNdc.set(0.25 + Math.sin(time * 0.22) * 0.12, Math.cos(time * 0.18) * 0.1);
    ray.set(pointerNdc.x, pointerNdc.y, 0.5).unproject(camera);
    ray.sub(camera.position).normalize();
    const distance = ray.z !== 0 ? -camera.position.z / ray.z : 0;
    pointer.set(camera.position.x + ray.x * distance, camera.position.y + ray.y * distance);

    camera.position.x = -0.55 + pointerNdc.x * 0.18;
    camera.position.y = 0.22 + pointerNdc.y * 0.1;
    camera.lookAt(look);

    for (const ribbon of ribbons) {
      const force = curl(ribbon.head.x * 0.42 + time * 0.08, ribbon.head.y * 0.42);
      const toX = pointer.x - ribbon.head.x;
      const toY = pointer.y - ribbon.head.y;
      const dist = Math.hypot(toX, toY) || 0.001;
      const pull = smooth(1 - dist / 2.6) * (1 - amount);
      const speed = (0.55 + ribbon.hot * 0.9) * (mobile ? 0.75 : 1);
      ribbon.head.x += (force.x * speed + (-toY / dist) * pull * 1.6) * dt * 2.4;
      ribbon.head.y += (force.y * speed + (toX / dist) * pull * 1.6) * dt * 2.4;
      let wrapped = false;
      if (ribbon.head.x > 4.6) {
        ribbon.head.x = -3.6;
        wrapped = true;
      }
      if (ribbon.head.x < -4.2) {
        ribbon.head.x = 4.2;
        wrapped = true;
      }
      if (ribbon.head.y > 2.8) {
        ribbon.head.y = -2.6;
        wrapped = true;
      }
      if (ribbon.head.y < -2.8) {
        ribbon.head.y = 2.6;
        wrapped = true;
      }
      if (wrapped) {
        for (const point of ribbon.flow) {
          point.x = ribbon.head.x;
          point.y = ribbon.head.y;
          point.z = ribbon.depth;
        }
      }
      const headSlot = ribbon.flow[0];
      const moved = headSlot ? Math.hypot(ribbon.head.x - headSlot.x, ribbon.head.y - headSlot.y) : 1;
      if (moved > 0.04) {
        for (let i = trail - 1; i > 0; i -= 1) {
          const prev = ribbon.flow[i - 1];
          const curr = ribbon.flow[i];
          if (!prev || !curr) continue;
          curr.x = prev.x;
          curr.y = prev.y;
          curr.z = prev.z;
        }
        if (headSlot) {
          headSlot.x = ribbon.head.x;
          headSlot.y = ribbon.head.y;
          headSlot.z = ribbon.depth;
        }
      }
    }
    const ribbonAmount = options.mode === "compiler" ? 0 : amount;
    writeRibbons(ribbonAmount, time, options.mode === "compiler" ? (1 - amount) * (1 - amount) : 1);
    writeGlyphs(options.mode === "compiler" ? amount : 0, time);
    if (options.mode === "system") nodeMaterial.opacity = smooth(amount) * 1;
    if (core) {
      core.rotation.y = time * 0.18;
      core.rotation.x = Math.sin(time * 0.12) * 0.08;
      core.position.x = lerp(2.4, 1.55, amount);
      const seam = coreSeam?.material;
      if (seam && "opacity" in seam) seam.opacity = 0.35 + amount * 0.6;
    }

    if (mobile) renderer.render(scene, camera);
    else composer.render();
    if (!readySent) {
      readySent = true;
      options.onReady();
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
  const syncRun = () => {
    running = onScreen && tabVisible;
    if (running) schedule();
  };
  const intersection = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting === true;
    syncRun();
  });
  const onVisibility = () => {
    tabVisible = !document.hidden;
    syncRun();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const resizeObserver = new ResizeObserver(() => resize());
  resize();
  resizeObserver.observe(canvas.parentElement ?? canvas);
  intersection.observe(canvas);
  schedule();

  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointerdown", onPointer);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("pointerup", onPointerEnd);
    window.removeEventListener("pointercancel", onPointerEnd);
    ribbonGeometry.dispose();
    ribbonMaterial.dispose();
    specks.dispose();
    speckMaterial.dispose();
    nodeGeometry.dispose();
    nodeMaterial.dispose();
    glyphGeometry.dispose();
    glyphMaterial.dispose();
    glyphAtlas.texture.dispose();
    core?.geometry.dispose();
    if (core && core.material instanceof THREE.Material) core.material.dispose();
    env?.dispose();
    pmrem?.dispose();
    bloom.dispose();
    composer.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
