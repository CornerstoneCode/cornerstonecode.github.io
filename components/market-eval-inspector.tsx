"use client";

import { useId, useState } from "react";
import { exampleTraceSteps, goldenEvalChecks } from "@/lib/market-capabilities";

type InspectorTab = "trace" | "eval";

export function MarketEvalInspector() {
  const [tab, setTab] = useState<InspectorTab>("trace");
  const [stepIndex, setStepIndex] = useState(0);
  const tabListId = useId();
  const tracePanelId = `${tabListId}-trace`;
  const evalPanelId = `${tabListId}-eval`;
  const step = exampleTraceSteps[stepIndex];
  const lastStep = exampleTraceSteps.length - 1;

  return (
    <div className="mt-8 border border-line bg-paper">
      <div
        className="flex flex-wrap gap-2 border-b border-line px-4 py-3 sm:px-5"
        role="tablist"
        aria-label="Copilot trace and evaluations"
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          setTab((current) => (current === "trace" ? "eval" : "trace"));
        }}
      >
        <InspectorTabButton
          id={`${tabListId}-trace-tab`}
          controls={tracePanelId}
          selected={tab === "trace"}
          onSelect={() => setTab("trace")}
        >
          Example trace
        </InspectorTabButton>
        <InspectorTabButton
          id={`${tabListId}-eval-tab`}
          controls={evalPanelId}
          selected={tab === "eval"}
          onSelect={() => setTab("eval")}
        >
          Golden eval
        </InspectorTabButton>
      </div>

      {tab === "trace" ? (
        <div id={tracePanelId} role="tabpanel" aria-labelledby={`${tabListId}-trace-tab`} className="px-4 py-5 sm:px-5">
          <p className="text-sm leading-relaxed text-body">
            Example trace data for the hospital HVAC question on the hero screen. This is a replay of the path, not a live
            run.
          </p>
          <ol className="mt-5 grid gap-2 sm:grid-cols-4">
            {exampleTraceSteps.map((item, index) => {
              const current = index === stepIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={current ? "step" : undefined}
                    onClick={() => setStepIndex(index)}
                    className={`flex min-h-11 w-full items-center border px-3 py-2 text-left text-sm ${
                      current
                        ? "border-bronze bg-bone font-semibold text-copy"
                        : "border-line bg-paper text-body hover:border-bronze hover:text-copy"
                    }`}
                  >
                    <span className="mr-2 font-mono text-xs tracking-wide text-bronze">{index + 1}</span>
                    {item.title}
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-5">
            <p className="kicker kicker-quiet">
              Step {stepIndex + 1} of {exampleTraceSteps.length}
            </p>
            <h3 className="mt-2 text-lg font-medium tracking-tight text-copy">{step.title}</h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-body">{step.body}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStepIndex((current) => Math.max(0, current - 1))}
              disabled={stepIndex === 0}
              className="inline-flex min-h-11 items-center border border-line px-4 text-sm font-semibold text-copy disabled:cursor-not-allowed disabled:text-muted"
            >
              Previous step
            </button>
            <button
              type="button"
              onClick={() => setStepIndex((current) => Math.min(lastStep, current + 1))}
              disabled={stepIndex === lastStep}
              className="inline-flex min-h-11 items-center border border-line px-4 text-sm font-semibold text-copy disabled:cursor-not-allowed disabled:text-muted"
            >
              Next step
            </button>
          </div>
        </div>
      ) : (
        <div id={evalPanelId} role="tabpanel" aria-labelledby={`${tabListId}-eval-tab`} className="px-4 py-5 sm:px-5">
          <p className="text-sm leading-relaxed text-body">
            The golden set has 16 cases. Each case is scored on the checks below. A miss on a fail threshold fails the run
            and gates the build. This page does not publish pass rates.
          </p>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {goldenEvalChecks.map((check) => (
              <div key={check.name} className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-semibold text-copy sm:col-span-4">{check.name}</dt>
                <dd className="text-sm leading-relaxed text-body sm:col-span-8">{check.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-body">
            Routing accuracy and tool allow-list enforcement are deterministic checks. Relevance, groundedness, intent
            resolution, task adherence, and tool call accuracy are scored against the same 16 cases. Thresholds sit on
            those checks, and a failed threshold fails the run.
          </p>
        </div>
      )}
    </div>
  );
}

function InspectorTabButton({
  id,
  controls,
  selected,
  onSelect,
  children,
}: {
  id: string;
  controls: string;
  selected: boolean;
  onSelect: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-controls={controls}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      className={`inline-flex min-h-11 items-center px-3 text-sm font-semibold ${
        selected ? "text-copy underline decoration-bronze underline-offset-4" : "text-body hover:text-copy"
      }`}
    >
      {children}
    </button>
  );
}
