import { rm } from "node:fs/promises";
import { consultingPaths, siteConfig } from "../lib/site-config.ts";

if (siteConfig.consultingEnabled) {
  process.exit(0);
}

const placeholders = consultingPaths.map((path) => `out${path}`);

for (const path of placeholders) {
  await rm(path, { recursive: true, force: true });
}
