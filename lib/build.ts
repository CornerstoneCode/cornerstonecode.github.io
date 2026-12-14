export const buyWhen = [
  "The job is commodity. Email and payroll are in this group.",
  "A product already matches the workflow, and the seat count stays small.",
  "The business will not outgrow what it buys.",
] as const;

export const buildComparison = [
  {
    topic: "Fits the workflow",
    buy: "The team adapts to the product.",
    build: "The software follows the work.",
  },
  {
    topic: "Ownership",
    buy: "The vendor holds the system.",
    build: "You own the software and the data.",
  },
  {
    topic: "Licenses",
    buy: "A fee for every seat.",
    build: "No per-seat license that grows with headcount.",
  },
  {
    topic: "The systems you already run",
    buy: "The connections the vendor offers.",
    build: "Wired to the systems you already use.",
  },
  {
    topic: "Advantage",
    buy: "A competitor can subscribe.",
    build: "A competitor cannot buy the same system.",
  },
  {
    topic: "Roadmap",
    buy: "Set by the vendor.",
    build: "Set by you.",
  },
  {
    topic: "When the business changes",
    buy: "You wait on their release.",
    build: "The software changes with the work.",
  },
] as const;
