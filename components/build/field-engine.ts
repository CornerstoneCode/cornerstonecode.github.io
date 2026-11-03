import { systemOutline } from "@/components/build/field-paths";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

export type FieldMode = "system" | "compiler";

const INK = 0x14110f;

const VERT = /* glsl */ `
uniform float uTime;
uniform float uForm;
uniform vec2 uView;
uniform vec2 uPointer;
uniform float uMode;
uniform float uFit;
uniform vec2 uGlyphGrid;

varying vec2 vUv;
varying float vAlpha;
varying float vHeat;
varying float vGlyph;
varying float vMode;

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
vec3 curl(vec3 p){
  float e=0.12;
  float n1=snoise(p+vec3(0.0,e,0.0));
  float n2=snoise(p-vec3(0.0,e,0.0));
  float a=(n1-n2)/(2.0*e);
  n1=snoise(p+vec3(0.0,0.0,e));
  n2=snoise(p-vec3(0.0,0.0,e));
  float b=(n1-n2)/(2.0*e);
  n1=snoise(p+vec3(e,0.0,0.0));
  n2=snoise(p-vec3(e,0.0,0.0));
  float c=(n1-n2)/(2.0*e);
  return vec3(b-a,c-b,a-c);
}

vec2 outlinePoint(float id){
  float part=mod(floor(id/480.0), 7.0);
  float t=fract(id/480.0);
  if(part<1.0){
    float p=fract(t)*4.0;
    if(p<1.0) return vec2(mix(0.02,0.98,p), 0.04);
    if(p<2.0) return vec2(0.98, mix(0.04,0.96,p-1.0));
    if(p<3.0) return vec2(mix(0.98,0.02,p-2.0), 0.96);
    return vec2(0.02, mix(0.96,0.04,p-3.0));
  }
  if(part<2.0) return vec2(0.12, mix(0.12,0.88,t));
  if(part<3.0) return vec2(mix(0.24,0.94,t), 0.16);
  if(part<4.0){
    float p=t*4.0;
    if(p<1.0) return vec2(mix(0.24,0.94,p), 0.26);
    if(p<2.0) return vec2(0.94, mix(0.26,0.56,p-1.0));
    if(p<3.0) return vec2(mix(0.94,0.24,p-2.0), 0.56);
    return vec2(0.24, mix(0.56,0.26,p-3.0));
  }
  if(part<5.0) return vec2(mix(0.3,0.72,t), 0.34+mod(id,3.0)*0.055);
  if(part<6.0){
    float p=t*2.0;
    if(p<1.0) return vec2(mix(0.24,0.56,p), 0.66+mod(floor(id),2.0)*0.22);
    return vec2(mix(0.6,0.94,p-1.0), 0.72);
  }
  return vec2(0.74+sin(t*3.14159)*0.1, mix(0.34,0.82,t));
}

void main(){
  float id=float(gl_InstanceID);
  float seed=fract(sin(id*12.9898)*43758.5453);
  vMode=uMode;
  vGlyph=mod(id, 32.0);
  vec2 view=max(uView, vec2(0.001));
  float ang=id*0.618033;
  vec2 looseN=vec2(fract(sin(id*91.7)*41.3), sin(ang)*0.5+0.5);
  looseN+=0.04*vec2(sin(uTime*0.45+seed*6.28318), cos(uTime*0.32+seed*4.2));
  vec2 pointerN=clamp(vec2(uPointer.x/view.x*0.5+0.5, uPointer.y/view.y*0.5+0.5), vec2(0.0), vec2(1.0));
  vec2 delta=looseN-pointerN;
  float dist=length(delta);
  float influence=smoothstep(0.45, 0.05, dist);
  looseN+=vec2(-delta.y, delta.x)*influence*0.18;
  vec2 shapedN=outlinePoint(id);
  vec3 loose=vec3(view.x*mix(uFit, 0.94, looseN.x), view.y*mix(0.75, -0.75, looseN.y), 0.0);
  vec3 shaped=vec3(view.x*mix(uFit, 0.94, shapedN.x), view.y*mix(0.72, -0.72, shapedN.y), 0.0);
  float cols=max(uGlyphGrid.x, 1.0);
  float rowsG=max(uGlyphGrid.y, 1.0);
  vec3 linePos=vec3(uPointer.x+(mod(id, cols)-cols*0.5)*0.055, uPointer.y+(mod(floor(id/cols), rowsG)-rowsG*0.5)*0.1, 0.0);
  vec3 corePos=vec3(view.x*0.32, (fract(id*0.017)-0.5)*view.y*1.35, 0.0);
  vec3 posed=uMode<0.5
    ? mix(loose, shaped, uForm)
    : mix(mix(loose, linePos, influence*(1.0-uForm)), corePos, uForm);
  vec3 world=posed+vec3(position.x*2.2, position.y*0.55, 0.0)*0.02;
  vAlpha=0.72;
  vHeat=0.7;
  vUv=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(world, 1.0);
}
`;

const FRAG = /* glsl */ `
uniform sampler2D uGlyphs;
uniform vec2 uGlyphAtlas;
varying vec2 vUv;
varying float vAlpha;
varying float vHeat;
varying float vGlyph;
varying float vMode;

void main(){
  vec3 amber=vec3(0.851, 0.537, 0.231);
  vec3 hot=vec3(0.98, 0.91, 0.78);
  if(vMode<0.5){
    float across=1.0-smoothstep(0.2, 0.5, abs(vUv.y-0.5));
    float along=1.0-smoothstep(0.35, 0.5, abs(vUv.x-0.5));
    float glow=across*along;
    vec3 col=amber*glow*vAlpha*0.9;
    gl_FragColor=vec4(col, glow*vAlpha);
    return;
  }
  float cols=uGlyphAtlas.x;
  float rows=uGlyphAtlas.y;
  float index=floor(vGlyph+0.5);
  float glyphCol=mod(index, cols);
  float glyphRow=floor(index/cols);
  vec2 uv=(vec2(glyphCol, glyphRow)+vUv)/vec2(cols, rows);
  float mask=texture2D(uGlyphs, uv).r;
  float body=smoothstep(0.2, 0.85, mask);
  vec3 ink=mix(amber, hot, 0.35)*body*vAlpha*1.15;
  gl_FragColor=vec4(ink, body*vAlpha);
}
`;

const CORE_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vLocal;
void main(){
  vec4 world=modelMatrix*vec4(position, 1.0);
  vWorld=world.xyz;
  vLocal=position;
  vNormal=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*world;
}
`;

const CORE_FRAG = /* glsl */ `
uniform float uForm;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vLocal;
void main(){
  vec3 viewDir=normalize(cameraPosition-vWorld);
  float fres=pow(1.0-abs(dot(normalize(vNormal), viewDir)), 1.7);
  float seamX=smoothstep(0.045, 0.0, abs(fract(vLocal.y*4.0)-0.5));
  float seamY=smoothstep(0.04, 0.0, abs(fract(vLocal.x*3.0)-0.5));
  float crack=smoothstep(0.06, 0.0, abs(vLocal.x));
  float seam=max(max(seamX, seamY)*0.55, crack*0.35);
  vec3 base=vec3(0.045, 0.038, 0.032);
  vec3 amber=vec3(0.851, 0.45, 0.16);
  vec3 col=base+amber*(fres*0.85+seam);
  gl_FragColor=vec4(col, uForm);
}
`;

function hash(index: number) {
  const value = Math.sin(index * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

function makeGlyphTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const glyphs = "abcdefghijklmnopqrstuvwxyz{}[]();:=/<>";
  if (!ctx) {
    return { texture: new THREE.CanvasTexture(canvas), count: 1, cols: 1, rows: 1 };
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f6efe4";
  ctx.font = "500 40px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cols = 8;
  const rows = 4;
  const cellX = canvas.width / cols;
  const cellY = canvas.height / rows;
  for (let i = 0; i < glyphs.length; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    ctx.fillText(glyphs[i] ?? "", col * cellX + cellX / 2, row * cellY + cellY / 2 + 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return { texture, count: glyphs.length, cols, rows };
}

export function mountField(
  canvas: HTMLCanvasElement,
  options: {
    mode: FieldMode;
    scrollRef: { current: number };
    onReady: () => void;
  },
) {
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  const count = mobile ? 640 : 2800;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(INK, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  const dpr = Math.min(mobile ? 1.5 : 1.75, window.devicePixelRatio || 1);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0, 8.2);

  const outline = systemOutline();
  const cols = mobile ? 16 : 26;
  const rows = 6;

  const glyphAtlas = makeGlyphTexture();
  const uniforms = {
    uTime: { value: 0 },
    uForm: { value: 0 },
    uView: { value: new THREE.Vector2(4, 2) },
    uPointer: { value: new THREE.Vector2(1.2, 0.1) },
    uMode: { value: options.mode === "compiler" ? 1 : 0 },
    uFit: { value: mobile ? 0.34 : 0.08 },
    uGlyphGrid: { value: new THREE.Vector2(cols, rows) },
    uGlyphs: { value: glyphAtlas.texture },
    uGlyphAtlas: { value: new THREE.Vector2(glyphAtlas.cols, glyphAtlas.rows) },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const filaments = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), material, count);
  const packed = filaments.instanceMatrix.array;
  for (let i = 0; i < count; i += 1) {
    const bias = Math.pow(hash(i + 3), 0.55);
    const point = outline[i % outline.length] ?? outline[0];
    const jitter = (hash(i + 29) - 0.5) * 0.012;
    const face = i % 6;
    const coreX = face === 2 ? 1 : face === 3 ? -1 : hash(i + 41) * 2 - 1;
    const coreY = face === 4 ? 1 : face === 5 ? -1 : hash(i + 53) * 2 - 1;
    const coreZ = face < 2 ? (face === 0 ? 1 : -1) : hash(i) * 2 - 1;
    const offset = i * 16;
    packed[offset] = -0.15 + bias * 1.05;
    packed[offset + 1] = (hash(i + 11) - 0.5) * 1.7;
    packed[offset + 2] = (hash(i + 19) - 0.5) * 1.4;
    packed[offset + 3] = hash(i + 7);
    packed[offset + 4] = options.mode === "compiler" ? i % cols : (point?.x ?? 0.5) - (point?.ty ?? 0) * jitter;
    packed[offset + 5] = options.mode === "compiler" ? Math.floor(i / cols) % rows : (point?.y ?? 0.5) + (point?.tx ?? 0) * jitter;
    packed[offset + 6] = point?.tx ?? 1;
    packed[offset + 7] = point?.ty ?? 0;
    packed[offset + 8] = coreX;
    packed[offset + 9] = coreY;
    packed[offset + 10] = coreZ;
    packed[offset + 11] = 0.28 + hash(i + 13) * 0.55;
    packed[offset + 12] = hash(i + 17) > 0.1 ? 1 : 0;
    packed[offset + 13] = point?.flow ?? 0;
    packed[offset + 14] = Math.floor(hash(i + 23) * 32);
    packed[offset + 15] = 1;
  }
  filaments.instanceMatrix.needsUpdate = true;
  filaments.frustumCulled = false;
  filaments.renderOrder = 1;

  const coreUniforms = { uForm: { value: 0 } };
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: CORE_VERT,
    fragmentShader: CORE_FRAG,
    transparent: true,
    depthWrite: false,
  });
  const core = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), coreMaterial);
  core.visible = options.mode === "compiler";
  core.renderOrder = 0;
  scene.add(core);
  scene.add(filaments);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.28, 0.35, 0.72);
  if (!mobile) composer.addPass(bloom);

  const pointerNdc = new THREE.Vector2(0.35, 0.05);
  let userPointer = false;
  let touching = false;
  const onPointer = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      return;
    }
    userPointer = true;
    touching = event.pointerType === "touch";
    pointerNdc.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -(((event.clientY - rect.top) / rect.height) * 2 - 1),
    );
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

  let form = 0;
  let accumulator = 0;
  let idle = 0;
  let seenScroll = false;
  let readySent = false;
  let disposed = false;
  let raf = 0;
  const clock = new THREE.Clock();
  const ray = new THREE.Vector3();

  const resize = () => {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    const narrow = width < 800;
    renderer.setPixelRatio(Math.min(narrow ? 1.5 : 1.75, window.devicePixelRatio || 1));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const halfH = Math.tan((camera.fov * Math.PI) / 180 / 2) * camera.position.z;
    const halfW = halfH * camera.aspect;
    uniforms.uView.value.set(halfW, halfH);
    uniforms.uFit.value = narrow ? 0.58 : 0.16;
    composer.setSize(width, height);
    const scale = narrow ? 0.45 : 0.62;
    bloom.setSize(Math.max(128, Math.floor(width * scale)), Math.max(128, Math.floor(height * scale)));
    core.position.set(halfW * 0.34, 0, 0);
    core.scale.set(halfH * 0.7, halfH * 1.45, halfH * 0.32);
  };

  const render = () => {
    const dt = Math.min(0.05, clock.getDelta());
    if (mobile) {
      accumulator += dt;
      if (accumulator < 0.042) return;
      accumulator = 0;
    }
    const time = clock.elapsedTime;
    const scroll = options.scrollRef.current;
    if (scroll > 0.025) seenScroll = true;
    let target = scroll;
    if (!seenScroll) {
      idle += dt;
      const intro = idle < 2.2 ? 0 : Math.min(1, (idle - 2.2) / 3.6);
      target = Math.max(scroll, intro);
    }
    form += (target - form) * (1 - Math.exp(-3.1 * dt));
    uniforms.uTime.value = time;
    uniforms.uForm.value = form;
    coreUniforms.uForm.value = form;

    const view = uniforms.uView.value;
    const auto = mobile ? !touching : !userPointer;
    if (auto) {
      pointerNdc.set(0.28 + Math.sin(time * 0.23) * 0.16, Math.cos(time * 0.19) * 0.18);
    }
    ray.set(pointerNdc.x, pointerNdc.y, 0.5).unproject(camera);
    ray.sub(camera.position).normalize();
    const distance = ray.z !== 0 ? -camera.position.z / ray.z : 0;
    const hitX = camera.position.x + ray.x * distance;
    const hitY = camera.position.y + ray.y * distance;
    uniforms.uPointer.value.set(Math.max(hitX, -view.x * 0.02), hitY);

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

  resize();
  const resizeObserver = new ResizeObserver(() => resize());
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
    filaments.geometry.dispose();
    material.dispose();
    glyphAtlas.texture.dispose();
    core.geometry.dispose();
    coreMaterial.dispose();
    bloom.dispose();
    composer.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
