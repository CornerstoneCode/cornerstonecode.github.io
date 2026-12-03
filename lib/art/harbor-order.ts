export const harborLines = [
  { line: "10", item: "HX-2240", description: "HEX BOLT 3/4 X 4 GR8", qty: "400", amount: "$248.00", status: "Allocated" },
  { line: "20", item: "FW-0750", description: "FLAT WASHER 3/4 ZN", qty: "400", amount: "$36.00", status: "Allocated" },
  { line: "30", item: "AN-1180", description: "ANCHOR WEDGE 5/8 X 6", qty: "120", amount: "$258.00", status: "Allocated" },
  { line: "40", item: "CH-3300", description: "CHANNEL STRUT 12GA 10FT", qty: "36", amount: "$892.80", status: "Allocated" },
  { line: "50", item: "BR-0412", description: "BEAM CLAMP 1/2 RD", qty: "60", amount: "$204.00", status: "Picking" },
  { line: "60", item: "TH-0500", description: "THREADED ROD 1/2 X 10", qty: "48", amount: "$420.00", status: "Picking" },
] as const;

export type HarborLine = (typeof harborLines)[number];

export const harborOrder = {
  program: "OE210",
  screen: "ORDER ENTRY - MAINTAIN",
  date: "12/02/26",
  system: "SYS01",
  order: "048213",
  so: "SO-048213",
  customerCode: "HARBOR01",
  customer: "Harbor Supply Co.",
  shipTo: "HARBOR SUPPLY CO",
  po: "7731-B",
  termsCode: "NET30",
  terms: "Net 30",
  ship: "Dec 4",
  totalPlain: "2,058.80",
  total: "$2,058.80",
} as const;

/** Terminal descriptions are clipped to the green-screen column. */
export function terminalDescription(description: string): string {
  return description.slice(0, 18);
}

/** Modern descriptions title-case words that are not already a size or grade. */
export function modernDescription(description: string): string {
  return description
    .split(" ")
    .map((word) => (/[0-9]/.test(word) ? word : `${word.charAt(0)}${word.slice(1).toLowerCase()}`))
    .join(" ");
}

export const returnsRun = {
  desk: "returns-desk",
  id: "7f3a",
  memo: "CM-2291",
  approver: "D. Ruiz",
  approvedAt: "09:44",
  amount: "$148.80",
  qty: "6",
  unit: "$24.80",
  item: "CH-3300",
  itemDescription: "Channel Strut 12GA 10FT",
  reason: "Damaged in transit",
  modelCalls: "4",
  tokens: "11.2k",
  cost: "$0.031",
  evalCases: "212",
  dailyLimit: "$5k",
} as const;
