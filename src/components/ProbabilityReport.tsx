import { useState } from "react";
import type { MappingReport } from "../mappingEngine";
import { reportToText } from "../mappingEngine";
import { SectionDivider } from "./SectionDivider";

export function ProbabilityReport({
  report,
  preview = false,
}: {
  report: MappingReport;
  preview?: boolean;
}) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "unavailable">("idle");

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(reportToText(report));
      setCopyStatus("copied");
    } catch {
      setCopyStatus("unavailable");
    }
    window.setTimeout(() => setCopyStatus("idle"), 2200);
  }

  return (
    <div className={`report-shell ${preview ? "report-preview" : ""}`} aria-live={preview ? "off" : "polite"}>
      <header className="report-header">
        <div>
          <SectionDivider number={preview ? "Sample map" : "Generated map"} light>
            Decision intelligence brief
          </SectionDivider>
          <h3 className="mt-7 max-w-3xl font-display text-4xl leading-[.95] md:text-6xl">
            {report.coreThoughtSummary}
          </h3>
        </div>
        <div className="report-readiness">
          <span>Input readiness</span>
          <strong>{report.inputReadiness}%</strong>
          <small>Not outcome probability</small>
        </div>
      </header>

      <div className="report-meta">
        <span>{report.input.type}</span>
        <span>Horizon / {report.input.timeHorizon}</span>
        <span>{report.generatedAt}</span>
      </div>

      <section className="report-block">
        <p className="report-label">Core thought summary</p>
        <p className="report-lead">{report.coreThoughtSummary}</p>
      </section>

      <section className="report-possibility-grid">
        <div className="primary-possibility">
          <p className="report-label">Primary downstream possibility</p>
          <strong>{report.primaryPossibility.probability}%</strong>
          <small>Strategic probability estimate</small>
          <h4>{report.primaryPossibility.title}</h4>
          <p>{report.primaryPossibility.summary}</p>
        </div>
        <div className="secondary-possibilities">
          <p className="report-label">Secondary downstream possibilities</p>
          {report.secondaryPossibilities.map((scenario) => (
            <div key={scenario.title}>
              <span>{scenario.probability}%</span>
              <p><strong>{scenario.title}</strong>{scenario.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="report-block">
        <div className="report-block-heading">
          <p className="report-label">Probability map</p>
          <p>Percentages are strategic probability estimates, not scientific certainty.</p>
        </div>
        <div className="scenario-grid">
          {report.scenarios.map((scenario, index) => (
            <article key={scenario.title} className="scenario-card">
              <div className="scenario-topline">
                <span>0{index + 1}</span>
                <div>
                  <strong>{scenario.probability}%</strong>
                  <small>Strategic estimate</small>
                </div>
              </div>
              <div className="probability-track" aria-label={`${scenario.probability} percent probability estimate`}>
                <span style={{ width: `${scenario.probability}%` }} />
              </div>
              <h4>{scenario.title}</h4>
              <p>{scenario.summary}</p>
              <dl>
                <dt>Probability increases with</dt>
                <dd>{scenario.increases}</dd>
                <dt>Probability reduces with</dt>
                <dd>{scenario.reduces}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {!preview && (
        <>
          <div className="report-analysis-grid">
            <section>
              <p className="report-label">Probability changers</p>
              <ol className="changer-list">
                {report.probabilityChangers.map((changer, index) => (
                  <li key={changer}>
                    <span>0{index + 1}</span>
                    {changer}
                  </li>
                ))}
              </ol>
            </section>
            <div>
              <ReportFinding label="Thought gap" text={report.thoughtGap} />
              <ReportFinding label="Risk path" text={report.riskPath} />
            </div>
          </div>

          <div className="report-conclusion">
            <ReportFinding label="Best first move" text={report.bestFirstMove} featured />
            <ReportFinding label="Long-term form" text={report.longTermForm} />
          </div>

          <footer className="report-footer">
            <p>
              These percentages are strategic probability estimates, not scientific certainty or
              predictions. This tool helps users reason about possible outcomes, gaps, and decision paths.
            </p>
            <button type="button" className="button-gold" onClick={copyReport}>
              {copyStatus === "copied"
                ? "Report copied"
                : copyStatus === "unavailable"
                  ? "Copy unavailable"
                  : "Copy report"}
            </button>
          </footer>
        </>
      )}
    </div>
  );
}

function ReportFinding({
  label,
  text,
  featured = false,
}: {
  label: string;
  text: string;
  featured?: boolean;
}) {
  return (
    <section className={`report-finding ${featured ? "featured" : ""}`}>
      <p className="report-label">{label}</p>
      <p>{text}</p>
    </section>
  );
}
