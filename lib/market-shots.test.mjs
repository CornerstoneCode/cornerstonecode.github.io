import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import sharp from "sharp";
import sizes from "./market-shots.generated.json" with { type: "json" };

const forbidden = [
  /brasfield/i,
  /gorrie/i,
  /legence/i,
  /uslbm/i,
  /\blgn\b/i,
  /azure ai foundry/i,
  /\u2014/,
  /\u2013/,
];

const copyFiles = [
  "lib/market-intelligence.ts",
  "lib/market-capabilities.ts",
  "app/work/market-intelligence/page.tsx",
  "components/home/featured-work.tsx",
  "components/market-shot.tsx",
  "components/market-hero.tsx",
  "components/market-eval-inspector.tsx",
  "scripts/compose-market-images.mjs",
  "scripts/copilot-drawer.html",
];

describe("market intelligence images", () => {
  it("matches the declared width and height", async () => {
    for (const [id, shot] of Object.entries(sizes)) {
      for (const width of shot.widths) {
        for (const ext of ["avif", "webp"]) {
          const file = `public/images/market-intelligence/${id}-${width}.${ext}`;
          const meta = await sharp(file).metadata();
          assert.equal(meta.width, width, file);
        }
      }
      const largest = shot.widths.at(-1);
      const meta = await sharp(`public/images/market-intelligence/${id}-${largest}.webp`).metadata();
      assert.equal(meta.width, shot.width, id);
      assert.equal(meta.height, shot.height, id);
    }
  });

  it("ships a 1200 by 630 share image", async () => {
    for (const file of ["public/og.png", "public/images/market-intelligence/og.png"]) {
      const meta = await sharp(file).metadata();
      assert.equal(meta.width, 1200, file);
      assert.equal(meta.height, 630, file);
    }
  });
});

describe("market intelligence copy", () => {
  it("does not name a client or use a dash", async () => {
    for (const file of copyFiles) {
      const text = await readFile(file, "utf8");
      for (const pattern of forbidden) {
        assert.equal(pattern.test(text), false, `${file} matched ${pattern}`);
      }
    }
  });
});
