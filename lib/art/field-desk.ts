export const deskStats = [
  { value: "14", label: "Open", spark: "4,14 10,11 16,12 22,8 28,9 34,5 40,6" },
  { value: "6", label: "On site", spark: "4,12 10,10 16,11 22,7 28,6 34,8 40,4" },
  { value: "3", label: "Waiting", spark: "4,6 10,8 16,7 22,10 28,9 34,12 40,11" },
  { value: "2", label: "To approve", spark: "4,10 10,10 16,8 22,9 28,6 34,7 40,5" },
] as const;

export const deskOrders = [
  { id: "WO-1842", place: "Pier 4", task: "Lamp run", crew: "N-14", state: "On site", start: "07:30" },
  { id: "WO-1848", place: "Unit B", task: "HVAC filter", crew: "N-06", state: "Scheduled", start: "09:00" },
  { id: "WO-1851", place: "Panel 2", task: "Breaker check", crew: "N-03", state: "Waiting", start: "11:30" },
  { id: "WO-1855", place: "Roof B", task: "Leak trace", crew: "N-14", state: "On site", start: "08:10" },
  { id: "WO-1860", place: "Valve yard", task: "Swap", crew: "N-09", state: "Scheduled", start: "14:00" },
  { id: "WO-1864", place: "Gate", task: "Badge reader", crew: "N-06", state: "Waiting", start: "15:10" },
  { id: "WO-1866", place: "Shop", task: "Parts count", crew: "N-03", state: "Scheduled", start: "13:00" },
  { id: "WO-1871", place: "Berth 2", task: "Line check", crew: "N-09", state: "On site", start: "07:50" },
] as const;

export const deskApprovals = [
  { id: "AP-220", item: "Replacement pump", amount: "$4,800", state: "Ready" },
  { id: "AP-221", item: "Night crane", amount: "$6,400", state: "Needs a person" },
  { id: "AP-218", item: "Filter set", amount: "$860", state: "Ready" },
] as const;

export const deskHours = ["07", "09", "11", "13", "15"] as const;

export const deskBlocks = [
  { crew: "N-14", jobs: [1, 1, 0, 1, 0] },
  { crew: "N-06", jobs: [0, 1, 1, 1, 0] },
  { crew: "N-03", jobs: [0, 0, 1, 1, 1] },
  { crew: "N-09", jobs: [1, 0, 0, 1, 1] },
] as const;

export const navItems = ["Desk", "Plan", "Crew", "Parts"] as const;
