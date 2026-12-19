import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import sharp from "sharp";
import sizes from "./agent-shots.generated.json" with { type: "json" };

const forbidden = [/brasfield/i, /gorrie/i, /legence/i, /uslbm/i, /\blgn\b/i, /\u2014/, /\u2013/];

const copyFiles = [
  "lib/agent-control-plane.ts",
  "app/work/agent-control-plane/page.tsx",
  "components/home/featured-work.tsx",
  "components/agent-shot.tsx",
  "scripts/compose-agent-images.mjs",
];

describe("agent control plane images", () => {
  it("matches the declared width and height", async () => {
    for (const [id, shot] of Object.entries(sizes)) {
      for (const width of shot.widths) {
        for (const ext of ["avif", "webp"]) {
          const file = `public/images/agent-control-plane/${id}-${width}.${ext}`;
          const meta = await sharp(file).metadata();
          assert.equal(meta.width, width, file);
        }
      }
      const largest = shot.widths.at(-1);
      const meta = await sharp(`public/images/agent-control-plane/${id}-${largest}.webp`).metadata();
      assert.equal(meta.width, shot.width, id);
      assert.equal(meta.height, shot.height, id);
    }
  });

  it("ships a 1200 by 630 share image", async () => {
    const meta = await sharp("public/images/agent-control-plane/og.png").metadata();
    assert.equal(meta.width, 1200);
    assert.equal(meta.height, 630);
  });
});

describe("agent control plane copy", () => {
  it("does not name a client or use a dash", async () => {
    for (const file of copyFiles) {
      const text = await readFile(file, "utf8");
      for (const pattern of forbidden) {
        assert.equal(pattern.test(text), false, `${file} matched ${pattern}`);
      }
    }
  });
});
