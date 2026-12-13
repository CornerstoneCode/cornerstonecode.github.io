const stages = [
  {
    kicker: "Sources",
    title: "The systems you run",
    detail: "ERP, CRM, project tools, files.",
  },
  {
    kicker: "Decision",
    title: "One record, one owner",
    detail: "A written rule for which system wins.",
    accent: true,
  },
  {
    kicker: "Record",
    title: "A log of every run",
    detail: "What moved, what failed, who was told.",
  },
] as const;

export function RecordDiagram() {
  return (
    <figure className="mt-4 lg:mt-8">
      <figcaption className="kicker text-body">How a connection is shaped</figcaption>
      <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
        {stages.map((stage, index) => (
          <div key={stage.title} className="flex gap-4 md:block">
            <div className="flex flex-col items-center md:hidden" aria-hidden="true">
              <span className={`mt-1 size-2.5 ${"accent" in stage && stage.accent ? "bg-amber" : "bg-ink"}`} />
              {index < stages.length - 1 ? <span className="mt-2 w-px flex-1 bg-stone" /> : null}
            </div>
            <div className={`min-w-0 flex-1 border-t-2 pb-2 pt-5 md:min-h-full ${"accent" in stage && stage.accent ? "border-amber" : "border-ink"}`}>
              <p className="kicker text-body">
                {String(index + 1).padStart(2, "0")} {stage.kicker}
              </p>
              <p className="mt-3 text-xl font-medium tracking-tight text-ink">{stage.title}</p>
              <p className="mt-2 text-base leading-relaxed text-body">{stage.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
