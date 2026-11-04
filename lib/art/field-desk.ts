export const deskStats = [
  { value: "14", label: "Open" },
  { value: "6", label: "On site" },
  { value: "3", label: "Waiting" },
  { value: "2", label: "To approve" },
] as const;

export const deskOrders = [
  { id: "WO-1842", place: "Pier 4", task: "Lamp run", crew: "N-14", state: "On site", start: "07:30" },
  { id: "WO-1848", place: "Unit B", task: "HVAC filter", crew: "N-06", state: "Scheduled", start: "09:00" },
  { id: "WO-1851", place: "Panel 2", task: "Breaker check", crew: "N-03", state: "Waiting", start: "11:30" },
  { id: "WO-1855", place: "Roof B", task: "Leak trace", crew: "N-14", state: "On site", start: "08:10" },
  { id: "WO-1860", place: "Valve yard", task: "Swap", crew: "N-09", state: "Scheduled", start: "14:00" },
] as const;

export const deskApprovals = [
  { id: "AP-220", item: "Replacement pump", amount: "$4,800", rule: "Under $5k", state: "Ready" },
  { id: "AP-221", item: "Night crane", amount: "$6,400", rule: "Over $5k", state: "Needs a person" },
  { id: "AP-218", item: "Filter set", amount: "$860", rule: "Under $5k", state: "Ready" },
] as const;

export const deskHours = ["07", "09", "11", "13", "15"] as const;

export const deskBlocks = [
  { crew: "N-14", jobs: [0, 1, 0, 1, 0] },
  { crew: "N-06", jobs: [0, 0, 1, 1, 0] },
  { crew: "N-03", jobs: [0, 0, 0, 1, 1] },
] as const;
