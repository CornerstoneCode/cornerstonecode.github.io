import { siteConfig } from "@/lib/site-config";
import { DEPLOYSLIM_PATH, EFCORE_SQLITE_PATH, HEYPOCKET_SYNC_PATH, OPEN_SOURCE_PATH } from "@/lib/site";

export const OPEN_SOURCE_UPDATED = "2026-12-13";

export const OPEN_SOURCE_TITLE = "Open Source";

export const OPEN_SOURCE_DESCRIPTION = siteConfig.consultingEnabled
  ? "CornerstoneCode maintains production-grade open-source software under the MIT license: developer tools, libraries, and plugins anyone can inspect, use, and contribute to."
  : "I maintain MIT-licensed developer tools, libraries, and plugins. Open source published as CornerstoneCode on GitHub.";

export const MIT_LICENSE_URL = "https://opensource.org/licenses/MIT";

export const HEYPOCKET_SYNC_UPDATED = OPEN_SOURCE_UPDATED;

export const HEYPOCKET_SYNC_TITLE = "HeyPocket Sync";

export const HEYPOCKET_SYNC_DESCRIPTION =
  "HeyPocket Sync is a free, MIT-licensed Obsidian community plugin from CornerstoneCode. It writes HeyPocket voice recorder summaries, action items, transcripts, People and Topics hubs, Bases views, and Canvas into local Markdown notes.";

export const HEYPOCKET_SYNC_LICENSE = MIT_LICENSE_URL;

export const HEYPOCKET_REPO_URL = "https://github.com/CornerstoneCode/heypocket-to-obsidian";

export const HEYPOCKET_LANDING_URL = "https://cornerstonecode.github.io/heypocket-to-obsidian/";

export const HEYPOCKET_INSTALL_URL = "https://community.obsidian.md/plugins/heypocket-sync";

export const EFCORE_SQLITE_TITLE = "EntityFrameworkCore.Sqlite.Concurrency";

export const EFCORE_SQLITE_DESCRIPTION =
  "EntityFrameworkCore.Sqlite.Concurrency is a free, MIT-licensed NuGet package from CornerstoneCode. It stops SQLite Error 5 in Entity Framework Core, including database is locked, SQLITE_BUSY, and SQLITE_BUSY_SNAPSHOT, with a write queue, WAL mode, BEGIN IMMEDIATE, exponential retry, and bulk inserts up to 161 times faster.";

export const EFCORE_REPO_URL = "https://github.com/CornerstoneCode/EntityFrameworkCore.Sqlite.Concurrency";

export const EFCORE_NUGET_URL = "https://www.nuget.org/packages/EntityFrameworkCore.Sqlite.Concurrency";

export const DEPLOYSLIM_TITLE = "DeploySlim";

export const DEPLOYSLIM_DESCRIPTION =
  "DeploySlim is a free, MIT-licensed composite GitHub Action from CornerstoneCode. A Python script in the action pre-compresses static web assets, including HTML, CSS, JavaScript, SVG, JSON, XML, and WASM, with Brotli and Gzip on Linux and Windows GitHub Actions runners. The original files stay in place, and the compressed copies sit beside them.";

export const DEPLOYSLIM_REPO_URL = "https://github.com/CornerstoneCode/DeploySlim";

export type OpenSourceLink = {
  href: string;
  label: string;
};

export type OpenSourceProject = {
  name: string;
  crumb: string;
  navLabel: string;
  path: string;
  stack: string;
  summary: string;
  description: string;
  updated: string;
  language: string;
  applicationCategory: string;
  operatingSystem: string;
  runtimePlatform: string;
  repoUrl: string;
  license: string;
  links: readonly OpenSourceLink[];
  features: readonly string[];
  installUrl?: string;
  downloadUrl?: string;
};

export type OpenSourcePoint = {
  label: string;
  detail: string;
};

export const heypocketLinks = [
  {
    href: HEYPOCKET_REPO_URL,
    label: "HeyPocket Sync on GitHub",
  },
  {
    href: HEYPOCKET_LANDING_URL,
    label: "HeyPocket Sync landing page",
  },
  {
    href: HEYPOCKET_INSTALL_URL,
    label: "HeyPocket Sync in the Obsidian community plugins directory",
  },
] as const;

export const efcoreLinks = [
  {
    href: EFCORE_REPO_URL,
    label: "EntityFrameworkCore.Sqlite.Concurrency on GitHub",
  },
  {
    href: EFCORE_NUGET_URL,
    label: "EntityFrameworkCore.Sqlite.Concurrency on NuGet",
  },
] as const;

export const deployslimLinks = [
  {
    href: DEPLOYSLIM_REPO_URL,
    label: "DeploySlim on GitHub",
  },
] as const;

export const heypocketWrites = [
  {
    label: "Recording notes",
    detail:
      "Each recording becomes a Markdown note with the summary, action items, transcript, and properties such as date, duration, tags, and source.",
  },
  {
    label: "People hubs",
    detail:
      "A person named in those notes gets a hub of topics, frequent collaborators, open action items, and the recordings that mention them.",
  },
  {
    label: "Topics hubs",
    detail: "A subject shared across recordings gets its own hub, linked to the people and notes that discuss it.",
  },
  {
    label: "Bases",
    detail: "Obsidian Bases views list recordings and people so the vault can sort and filter them.",
  },
  {
    label: "Canvas",
    detail: "An Obsidian Canvas maps people, recordings, and topics in one view.",
  },
  {
    label: "Graph view",
    detail: "The links are ordinary Markdown, so people, topics, and recordings show up in Obsidian graph view.",
  },
] as const;

const shotSize = { width: 1440, height: 900 } as const;

export const heypocketShots = [
  {
    src: "/images/heypocket-sync/synced-note.png",
    label: "Recording note",
    caption: "Summary, action items, and properties from a HeyPocket recording, stored as Markdown.",
    alt: "Obsidian recording note written by HeyPocket Sync, showing properties, a summary, and action items. Sample vault data.",
    ...shotSize,
  },
  {
    src: "/images/heypocket-sync/person-hub.png",
    label: "People hub",
    caption: "Topics, frequent collaborators, open action items, and a local graph of linked mentions.",
    alt: "Obsidian People hub written by HeyPocket Sync, with topics, frequent collaborators, open action items, and a local graph. Sample vault data.",
    ...shotSize,
  },
  {
    src: "/images/heypocket-sync/bases-view.png",
    label: "Bases",
    caption: "Recordings and people as tables, with dates, duration, tags, topics, and collaborators.",
    alt: "Obsidian Bases tables of HeyPocket recordings and people, with dates, tags, topics, and collaborators. Sample vault data.",
    ...shotSize,
  },
  {
    src: "/images/heypocket-sync/mind-map-canvas.png",
    label: "Canvas",
    caption: "A mind map of people, recordings, and topics in the vault.",
    alt: "Obsidian Canvas mind map from HeyPocket Sync, linking people, recordings, and topics. Sample vault data.",
    ...shotSize,
  },
  {
    src: "/images/heypocket-sync/graph-view.png",
    label: "Graph view",
    caption: "The same notes as a graph of people, topics, and recordings.",
    alt: "Obsidian graph view of people, topics, and recordings linked by HeyPocket Sync. Sample vault data.",
    ...shotSize,
  },
] as const;

export const heypocketFeatures = [
  "Recording summaries, action items, and transcripts as local Markdown",
  "People and Topics hubs",
  "Obsidian Bases views",
  "Obsidian Canvas mind map",
  "Links visible in Obsidian graph view",
] as const;

export const efcoreFeatures = [
  "Channel-based write queue for in-process SQLite writers",
  "WAL mode so reads continue during a write",
  "BEGIN IMMEDIATE transactions",
  "Exponential retry for SQLITE_BUSY and SQLITE_BUSY_SNAPSHOT",
  "Batched bulk inserts",
] as const;

export const deployslimFeatures = [
  "Brotli and Gzip pre-compression",
  "HTML, CSS, JavaScript, SVG, JSON, XML, and WASM",
  "Linux and Windows GitHub Actions build agents",
] as const;

export const heypocketProject: OpenSourceProject = {
  name: HEYPOCKET_SYNC_TITLE,
  crumb: HEYPOCKET_SYNC_TITLE,
  navLabel: HEYPOCKET_SYNC_TITLE,
  path: HEYPOCKET_SYNC_PATH,
  stack: "TypeScript / Obsidian Community Plugin",
  summary:
    "Writes HeyPocket voice recorder summaries, action items, transcripts, People and Topics hubs, Bases views, and Canvas into local Markdown notes.",
  description: HEYPOCKET_SYNC_DESCRIPTION,
  updated: HEYPOCKET_SYNC_UPDATED,
  language: "TypeScript",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Obsidian",
  runtimePlatform: "Obsidian",
  repoUrl: HEYPOCKET_REPO_URL,
  license: HEYPOCKET_SYNC_LICENSE,
  links: heypocketLinks,
  features: heypocketFeatures,
  installUrl: HEYPOCKET_INSTALL_URL,
};

export const efcoreProject: OpenSourceProject = {
  name: EFCORE_SQLITE_TITLE,
  crumb: "EFCore SQLite Concurrency",
  navLabel: "EF Core SQLite Concurrency",
  path: EFCORE_SQLITE_PATH,
  stack: "C# / .NET / NuGet Package",
  summary:
    "Stops SQLite Error 5 in Entity Framework Core: database is locked, SQLITE_BUSY, and SQLITE_BUSY_SNAPSHOT. Bulk inserts measure up to 161 times faster than saving one entity at a time.",
  description: EFCORE_SQLITE_DESCRIPTION,
  updated: OPEN_SOURCE_UPDATED,
  language: "C#",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  runtimePlatform: ".NET",
  repoUrl: EFCORE_REPO_URL,
  license: MIT_LICENSE_URL,
  links: efcoreLinks,
  features: efcoreFeatures,
  downloadUrl: EFCORE_NUGET_URL,
};

export const deployslimProject: OpenSourceProject = {
  name: DEPLOYSLIM_TITLE,
  crumb: DEPLOYSLIM_TITLE,
  navLabel: DEPLOYSLIM_TITLE,
  path: DEPLOYSLIM_PATH,
  stack: "Python / GitHub Action",
  summary:
    "A GitHub Action whose Python script pre-compresses static web assets with Brotli and Gzip on Linux and Windows runners.",
  description: DEPLOYSLIM_DESCRIPTION,
  updated: OPEN_SOURCE_UPDATED,
  language: "Python",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Linux, Windows",
  runtimePlatform: "GitHub Actions",
  repoUrl: DEPLOYSLIM_REPO_URL,
  license: MIT_LICENSE_URL,
  links: deployslimLinks,
  features: deployslimFeatures,
};

export const openSourceProjects = [heypocketProject, efcoreProject, deployslimProject] as const;

export const openSourceCrumb = { name: OPEN_SOURCE_TITLE, path: OPEN_SOURCE_PATH } as const;

export const heypocketCrumb = { name: HEYPOCKET_SYNC_TITLE, path: HEYPOCKET_SYNC_PATH } as const;

export const efcoreStops: readonly OpenSourcePoint[] = [
  {
    label: "database is locked",
    detail:
      "SQLite Error 5, SQLITE_BUSY, is what you get when two writers overlap. In one process, writes wait on a channel in FIFO order, so a single writer runs at a time.",
  },
  {
    label: "SQLITE_BUSY_SNAPSHOT",
    detail:
      "Extended result 517 still reads as database is locked. The transaction starts with BEGIN IMMEDIATE, and a stale snapshot restarts the whole operation instead of retrying one statement.",
  },
  {
    label: "Bulk inserts",
    detail:
      "Rows are written in batches, and the change tracker is cleared between batches. Against saving one entity at a time, inserts have measured up to 161 times faster.",
  },
];

export const efcoreMechanisms: readonly OpenSourcePoint[] = [
  {
    label: "Write queue",
    detail:
      "A channel holds pending writes. Callers park until their turn, which avoids waking every waiter when one write finishes.",
  },
  {
    label: "WAL mode",
    detail: "Write-ahead logging stays on, so reads are not blocked behind the writer.",
  },
  {
    label: "BEGIN IMMEDIATE",
    detail: "The write lock is taken at the start of the transaction, before later statements discover that the snapshot moved.",
  },
  {
    label: "Exponential retry",
    detail: "If SQLite still returns SQLITE_BUSY, the operation waits with exponential backoff and runs again.",
  },
  {
    label: "One machine",
    detail: "This is for a database file on local disk, in one process. A file on NFS or SMB is out of scope.",
  },
];

export const deployslimAssets: readonly OpenSourcePoint[] = [
  {
    label: "HTML, CSS, and JavaScript",
    detail: "The files a page is made of, compressed before they leave the build.",
  },
  {
    label: "SVG, JSON, and XML",
    detail: "Text formats that compress well, including markup and data files the site serves.",
  },
  {
    label: "WASM",
    detail: "WebAssembly modules are included with the other static assets.",
  },
];

export const deployslimRuns: readonly OpenSourcePoint[] = [
  {
    label: "Brotli and Gzip",
    detail:
      "Each matching file gets a .br copy and a .gz copy beside the original, so a server can send the encoding the browser accepts.",
  },
  {
    label: "Linux and Windows",
    detail: "The action runs on Linux and Windows build agents in GitHub Actions.",
  },
  {
    label: "Before deploy",
    detail:
      "Compression runs in the workflow after the site is built and before the files are published, so the transfer is smaller.",
  },
];

export const openSourcePractices: readonly OpenSourcePoint[] = [
  {
    label: "MIT license",
    detail:
      "The projects are permissive. Anyone may use, modify, and ship the code, including in commercial products, provided the license stays with it.",
  },
  {
    label: "Operational problems",
    detail:
      siteConfig.consultingEnabled
        ? "We publish tools for problems that show up in real systems: a locked SQLite database, static assets sent uncompressed, and notes that should stay local Markdown."
        : "I publish tools for problems that show up in real systems: a locked SQLite database, static assets sent uncompressed, and notes that should stay local Markdown.",
  },
  {
    label: "Documentation and tests",
    detail: "Repositories include documentation and tests so a reviewer can check a change against the behavior the project claims.",
  },
  {
    label: "Issues and pull requests",
    detail: siteConfig.consultingEnabled
      ? "Both are welcome on the project repository, or from the CornerstoneCode GitHub organization."
      : "Both are welcome on the project repository, or from github.com/CornerstoneCode.",
  },
];

export function getOpenSourceProject(path: string): OpenSourceProject {
  const project = openSourceProjects.find((item) => item.path === path);
  if (!project) {
    throw new Error(`Missing open source project for ${path}`);
  }
  return project;
}
