export type HeroNode = {
  id: string;
  label: string;
  /** Position as a fraction of the frame. */
  x: number;
  y: number;
  /** Drawn on the lighter mobile frame. */
  mobile: boolean;
};

export const HERO_HUB = { x: 0.5, y: 0.46 };

export const heroNodes: readonly HeroNode[] = [
  { id: "crm", label: "CRM", x: 0.22, y: 0.18, mobile: true },
  { id: "erp", label: "ERP", x: 0.78, y: 0.18, mobile: true },
  { id: "hr", label: "HR", x: 0.14, y: 0.42, mobile: false },
  { id: "commerce", label: "Commerce", x: 0.86, y: 0.42, mobile: false },
  { id: "warehouse", label: "Data warehouse", x: 0.24, y: 0.66, mobile: true },
  { id: "ai", label: "AI model", x: 0.76, y: 0.66, mobile: true },
  { id: "database", label: "Database", x: 0.36, y: 0.84, mobile: false },
  { id: "files", label: "Files", x: 0.64, y: 0.84, mobile: false },
];

export const HERO_VISUAL_TEXT =
  "Illustration of data moving between CRM, ERP, HR, commerce, a data warehouse, an AI model, a database, and files, through one hub. The counters on the diagram are decorative, not a live feed.";
