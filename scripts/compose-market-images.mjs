/**
 * Compose Construction Market Intelligence stills.
 *
 * Sources are the debranded screenshots in the bot store (or MARKET_SRC).
 * Outputs are AVIF and WebP in public/images/market-intelligence, plus the
 * page OG image and the site default public/og.png.
 *
 *   node scripts/compose-market-images.mjs
 *   PREVIEW=1 node scripts/compose-market-images.mjs
 */
import { spawnSync } from "node:child_process";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir =
  process.env.MARKET_SRC ?? "/cursor/stores/bot/site-assets/market-intelligence";
const outDir = path.join(root, "public/images/market-intelligence");
const previewDir = "/tmp/mi-preview";
const previewOnly = process.env.PREVIEW === "1";

const ink = "#110f0d";
const bone = "#f7f5f0";
const mist = "#c9c2b8";
const bronze = "#e09648";

const shots = {
  overview: "mi-overview.png",
  trade: "mi-trade-mix.png",
  map: "mi-map.png",
  notices: "mi-opportunities.png",
  advisor: "mi-advisor.png",
  forecast: "mi-forecast.png",
};

/** Crops in source pixels (3200x2000). */
const crops = {
  "kpi-obligated": { file: "overview", left: 468, top: 460, width: 672, height: 262, pad: 20, radius: 16 },
  "kpi-contractors": { file: "overview", left: 1144, top: 460, width: 668, height: 262, pad: 20, radius: 16 },
  "kpi-notices": { file: "overview", left: 1816, top: 460, width: 656, height: 262, pad: 20, radius: 16 },
  "kpi-due": { file: "overview", left: 2484, top: 460, width: 676, height: 262, pad: 20, radius: 16 },
  map: { file: "overview", left: 488, top: 948, width: 1960, height: 740, pad: 28, radius: 18 },
  texas: { file: "map", left: 2492, top: 468, width: 676, height: 548, pad: 28, radius: 18 },
  donut: { file: "trade", left: 508, top: 488, width: 980, height: 860, pad: 28, radius: 18 },
  calendar: { file: "notices", left: 468, top: 608, width: 2664, height: 392, pad: 20, radius: 16 },
  citations: { file: "advisor", left: 2168, top: 8, width: 1008, height: 812, pad: 28, radius: 18 },
  checks: { file: "forecast", left: 2468, top: 96, width: 712, height: 820, pad: 28, radius: 18 },
};

const frames = {
  overview: { file: "overview", inner: 1320 },
  trade: { file: "trade", inner: 1320 },
  notices: { file: "notices", inner: 1320 },
  advisor: { file: "advisor", inner: 1320 },
  forecast: { file: "forecast", inner: 1320 },
};

const cache = new Map();

async function prepared(fileKey) {
  if (cache.has(fileKey)) return cache.get(fileKey);
  const buffer = await sharp(path.join(srcDir, shots[fileKey]))
    .modulate({ brightness: 1.02, saturation: 1.05 })
    .png()
    .toBuffer();
  cache.set(fileKey, buffer);
  return buffer;
}

function svgBuffer(markup, width, height) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${markup}</svg>`,
  );
}

async function framed(fileKey, innerWidth) {
  const source = await prepared(fileKey);
  const meta = await sharp(source).metadata();
  const innerH = Math.round((meta.height / meta.width) * innerWidth);
  const chrome = 48;
  const radius = 18;
  const pad = 42;
  const canvasW = innerWidth + pad * 2;
  const canvasH = innerH + chrome + pad * 2;
  const shot = await sharp(source).resize(innerWidth, innerH, { fit: "fill" }).png().toBuffer();
  const shell = await sharp(
    svgBuffer(
      `
      <defs>
        <clipPath id="window">
          <rect width="${innerWidth}" height="${innerH + chrome}" rx="${radius}" ry="${radius}"/>
        </clipPath>
      </defs>
      <g clip-path="url(#window)">
        <rect width="${innerWidth}" height="${innerH + chrome}" fill="#1a1714"/>
        <circle cx="26" cy="24" r="4.5" fill="#5e584f"/>
        <circle cx="44" cy="24" r="4.5" fill="#5e584f"/>
        <circle cx="62" cy="24" r="4.5" fill="${bronze}"/>
        <text x="${innerWidth / 2}" y="29" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" fill="${mist}">Market Intelligence</text>
        <rect x="0" y="${chrome - 1}" width="${innerWidth}" height="1" fill="${bronze}" fill-opacity="0.55"/>
      </g>
      <rect x="0.5" y="0.5" width="${innerWidth - 1}" height="${innerH + chrome - 1}" rx="${radius}" fill="none" stroke="#f7f5f0" stroke-opacity="0.16"/>
      `,
      innerWidth,
      innerH + chrome,
    ),
  )
    .png()
    .toBuffer();

  const windowPng = await sharp(shell)
    .composite([{ input: shot, top: chrome, left: 0 }])
    .png()
    .toBuffer();
  const mask = svgBuffer(
    `<rect width="${innerWidth}" height="${innerH + chrome}" rx="${radius}" fill="#fff"/>`,
    innerWidth,
    innerH + chrome,
  );
  const rounded = await sharp(windowPng)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const shadow = await sharp(
    svgBuffer(
      `<rect x="${pad}" y="${pad + 14}" width="${innerWidth}" height="${innerH + chrome}" rx="${radius}" fill="#000" fill-opacity="0.48"/>`,
      canvasW,
      canvasH,
    ),
  )
    .blur(16)
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: canvasW,
      height: canvasH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: shadow, top: 0, left: 0 },
      { input: rounded, top: pad, left: pad },
    ])
    .png()
    .toBuffer();
}

async function callout(spec) {
  const source = await prepared(spec.file);
  const shot = await sharp(source)
    .extract({ left: spec.left, top: spec.top, width: spec.width, height: spec.height })
    .png()
    .toBuffer();
  const { width, height } = await sharp(shot).metadata();
  const radius = spec.radius;
  const pad = spec.pad;
  const canvasW = width + pad * 2;
  const canvasH = height + pad * 2;
  const mask = svgBuffer(
    `<rect width="${width}" height="${height}" rx="${radius}" fill="#fff"/>`,
    width,
    height,
  );
  const stroke = svgBuffer(
    `<rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="${Math.max(0, radius - 2)}" fill="none" stroke="${bronze}" stroke-width="3"/>`,
    width,
    height,
  );
  const rounded = await sharp(shot)
    .composite([
      { input: mask, blend: "dest-in" },
      { input: stroke, top: 0, left: 0 },
    ])
    .png()
    .toBuffer();
  const shadow = await sharp(
    svgBuffer(
      `<rect x="${pad}" y="${pad + 8}" width="${width}" height="${height}" rx="${radius}" fill="#000" fill-opacity="0.4"/>`,
      canvasW,
      canvasH,
    ),
  )
    .blur(12)
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: canvasW,
      height: canvasH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: shadow, top: 0, left: 0 },
      { input: rounded, top: pad, left: pad },
    ])
    .png()
    .toBuffer();
}

async function renderCopilotDrawer() {
  const html = path.join(root, "scripts/copilot-drawer.html");
  const shot = path.join(previewDir, "copilot-drawer-2x.png");
  const chrome = process.env.CHROME ?? "/usr/bin/google-chrome";
  spawnSync(
    "timeout",
    [
      "20",
      chrome,
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=2",
      "--window-size=1042,2000",
      `--screenshot=${shot}`,
      `file://${html}`,
    ],
    { stdio: "ignore" },
  );
  return sharp(shot).resize(1042, 2000, { kernel: "lanczos3" }).png().toBuffer();
}

async function mapWithCopilot() {
  const map = await prepared("map");
  const drawer = await renderCopilotDrawer();
  return sharp(map)
    .composite([{ input: drawer, left: 2158, top: 0 }])
    .png()
    .toBuffer();
}

async function heroFrame(source) {
  const innerWidth = 2400;
  const meta = await sharp(source).metadata();
  const innerH = Math.round((meta.height / meta.width) * innerWidth);
  const bezel = 16;
  const radius = 18;
  const glowPad = 64;
  const windowW = innerWidth + bezel * 2;
  const windowH = innerH + bezel * 2;
  const canvasW = windowW + glowPad * 2;
  const canvasH = windowH + glowPad * 2;
  const shot = await sharp(source).resize(innerWidth, innerH, { fit: "fill" }).png().toBuffer();
  const mask = svgBuffer(
    `<rect width="${innerWidth}" height="${innerH}" rx="${Math.max(0, radius - 6)}" fill="#fff"/>`,
    innerWidth,
    innerH,
  );
  const roundedShot = await sharp(shot)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  const shell = await sharp(
    svgBuffer(
      `
      <rect width="${windowW}" height="${windowH}" rx="${radius}" fill="#161310"/>
      <rect x="0.5" y="0.5" width="${windowW - 1}" height="${windowH - 1}" rx="${radius}" fill="none" stroke="${bronze}" stroke-width="1"/>
      <rect x="1.5" y="1.5" width="${windowW - 3}" height="${windowH - 3}" rx="${radius - 1}" fill="none" stroke="#f7f5f0" stroke-opacity="0.08"/>
      `,
      windowW,
      windowH,
    ),
  )
    .png()
    .toBuffer();
  const windowPng = await sharp(shell)
    .composite([{ input: roundedShot, top: bezel, left: bezel }])
    .png()
    .toBuffer();
  const windowMask = svgBuffer(
    `<rect width="${windowW}" height="${windowH}" rx="${radius}" fill="#fff"/>`,
    windowW,
    windowH,
  );
  const rounded = await sharp(windowPng)
    .composite([{ input: windowMask, blend: "dest-in" }])
    .png()
    .toBuffer();
  const glow = await sharp(
    svgBuffer(
      `
      <defs>
        <radialGradient id="g" cx="50%" cy="48%" r="62%">
          <stop offset="0%" stop-color="${bronze}" stop-opacity="0.38"/>
          <stop offset="46%" stop-color="#a15218" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${bronze}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${canvasW}" height="${canvasH}" fill="${ink}"/>
      <ellipse cx="${canvasW / 2}" cy="${canvasH / 2}" rx="${canvasW * 0.46}" ry="${canvasH * 0.42}" fill="url(#g)"/>
      `,
      canvasW,
      canvasH,
    ),
  )
    .png()
    .toBuffer();
  const shadow = await sharp(
    svgBuffer(
      `<rect x="${glowPad}" y="${glowPad + 18}" width="${windowW}" height="${windowH}" rx="${radius}" fill="#000" fill-opacity="0.55"/>`,
      canvasW,
      canvasH,
    ),
  )
    .blur(22)
    .png()
    .toBuffer();
  return sharp(glow)
    .composite([
      { input: shadow, top: 0, left: 0 },
      { input: rounded, top: glowPad, left: glowPad },
    ])
    .png()
    .toBuffer();
}

function textCard({ kicker, lines, foot }) {
  const title = lines
    .map((line, index) => `<tspan x="72" dy="${index === 0 ? 0 : 62}">${line}</tspan>`)
    .join("");
  return svgBuffer(
    `
    <rect x="72" y="68" width="22" height="22" fill="${bronze}"/>
    <text x="108" y="86" font-family="JetBrains Mono, sans-serif" font-size="16" letter-spacing="3" fill="${bronze}">${kicker}</text>
    <text x="72" y="250" font-family="Inter, sans-serif" font-size="48" font-weight="500" fill="${bone}">${title}</text>
    <text x="72" y="552" font-family="Inter, sans-serif" font-size="22" fill="${mist}">${foot}</text>
    `,
    1200,
    630,
  );
}

async function socialCard(buffer, { kicker, lines, foot, focus = "centre" }) {
  const photo = await sharp(buffer).resize(700, 630, { fit: "cover", position: focus }).png().toBuffer();
  const fade = svgBuffer(
    `
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${ink}"/>
        <stop offset="100%" stop-color="${ink}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="200" height="630" fill="url(#fade)"/>
    `,
    200,
    630,
  );
  const card = textCard({ kicker, lines, foot });
  return sharp({
    create: { width: 1200, height: 630, channels: 4, background: ink },
  })
    .composite([
      { input: photo, left: 560, top: 0 },
      { input: fade, left: 560, top: 0 },
      { input: card, left: 0, top: 0 },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function fit(buffer, maxWidth) {
  const meta = await sharp(buffer).metadata();
  if ((meta.width ?? 0) <= maxWidth) return buffer;
  return sharp(buffer).resize({ width: maxWidth }).png().toBuffer();
}

async function emit(id, buffer, widths) {
  const meta = await sharp(buffer).metadata();
  const natural = meta.width ?? widths[widths.length - 1];
  const used = [...new Set(widths.filter((width) => width < natural).concat(natural))].sort((a, b) => a - b);
  if (!previewOnly) {
    await Promise.all(
      used.flatMap((width) => {
        const resized = () => sharp(buffer).resize({ width, withoutEnlargement: true });
        return [
          resized().avif({ quality: 54, effort: 5, chromaSubsampling: "4:4:4" }).toFile(path.join(outDir, `${id}-${width}.avif`)),
          resized().webp({ quality: 80, effort: 4, smartSubsample: false }).toFile(path.join(outDir, `${id}-${width}.webp`)),
        ];
      }),
    );
  }
  const largest = used[used.length - 1];
  const sized = await sharp(buffer).resize({ width: largest, withoutEnlargement: true }).metadata();
  await sharp(buffer)
    .resize({ width: Math.min(largest, 900), withoutEnlargement: true })
    .png()
    .toFile(path.join(previewDir, `${id}.png`));
  return { width: sized.width, height: sized.height, widths: used };
}

async function main() {
  await mkdir(previewDir, { recursive: true });
  if (!previewOnly) {
    await mkdir(outDir, { recursive: true });
    const existing = await readdir(outDir);
    await Promise.all(
      existing
        .filter((name) => name.endsWith(".avif") || name.endsWith(".webp"))
        .map((name) => rm(path.join(outDir, name))),
    );
  }

  const heroBuffer = await heroFrame(await mapWithCopilot());

  const assets = {
    hero: await emit("hero", await fit(heroBuffer, 2400), [960, 1600]),
  };

  for (const [id, spec] of Object.entries(frames)) {
    const buffer = await framed(spec.file, spec.inner);
    assets[id] = await emit(id, await fit(buffer, 1400), [780]);
  }
  for (const [id, spec] of Object.entries(crops)) {
    const wide = spec.width > 1600;
    assets[id] = await emit(id, await fit(await callout(spec), wide ? 1400 : 960), [wide ? 800 : 560]);
  }

  const projectOg = await socialCard(heroBuffer, {
    kicker: "SELECTED WORK",
    lines: ["Construction", "Market Intelligence"],
    foot: "Figures shown are example data.",
    focus: "right",
  });
  const homeOg = await socialCard(heroBuffer, {
    kicker: "MIKE GOTFRYD",
    lines: ["Software engineering leader", "and principal architect."],
    foot: "Open source · Speaking · Birmingham",
    focus: "right",
  });
  await sharp(projectOg).png().toFile(path.join(previewDir, "og-project.png"));
  await sharp(homeOg).png().toFile(path.join(previewDir, "og-home.png"));

  if (!previewOnly) {
    await sharp(projectOg).toFile(path.join(outDir, "og.png"));
    await sharp(homeOg).toFile(path.join(root, "public/og.png"));
    await writeFile(path.join(root, "lib/market-shots.generated.json"), `${JSON.stringify(assets, null, 2)}\n`);
  }

  console.log(JSON.stringify(assets, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
