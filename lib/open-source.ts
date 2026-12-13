import { HEYPOCKET_SYNC_PATH } from "@/lib/site";

export const HEYPOCKET_SYNC_UPDATED = "2026-12-13";

export const HEYPOCKET_SYNC_TITLE = "HeyPocket Sync";

export const HEYPOCKET_SYNC_DESCRIPTION =
  "HeyPocket Sync is a free, MIT-licensed Obsidian community plugin from CornerstoneCode. It writes HeyPocket voice recorder summaries, action items, transcripts, People and Topics hubs, Bases views, and Canvas into local Markdown notes.";

export const HEYPOCKET_SYNC_LICENSE = "https://opensource.org/licenses/MIT";

export const HEYPOCKET_REPO_URL = "https://github.com/CornerstoneCode/heypocket-to-obsidian";

export const HEYPOCKET_LANDING_URL = "https://cornerstonecode.github.io/heypocket-to-obsidian/";

export const HEYPOCKET_INSTALL_URL = "https://community.obsidian.md/plugins/heypocket-sync";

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

export const heypocketCrumb = { name: HEYPOCKET_SYNC_TITLE, path: HEYPOCKET_SYNC_PATH } as const;
