import { useRef, useState, type FormEvent } from "react";
import {
  generateMappingReport,
  initialMappingInput,
  type Level,
  type MappingInput,
  type MappingReport,
  type MappingType,
  type TimeHorizon,
} from "../mappingEngine";
import { ProbabilityReport } from "./ProbabilityReport";
import { SectionDivider } from "./SectionDivider";

const mappingTypes: MappingType[] = [
  "Thought",
  "Vision",
  "Family Direction",
  "Partnership",
  "Career Path",
  "Institution/Business",
];

const levels: Level[] = ["Low", "Medium", "High"];
const horizons: TimeHorizon[] = ["3 months", "6 months", "1 year", "3 years", "5 years", "10 years"];

export function MappingTool() {
  const [input, setInput] = useState<MappingInput>(initialMappingInput);
  const [report, setReport] = useState<MappingReport | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof MappingInput>(key: K, value: MappingInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReport(generateMappingReport(input));
    window.setTimeout(() => reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function reset() {
    setInput({ ...initialMappingInput });
    setReport(null);
    document.querySelector("#mapper")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section id="mapper" className="mapping-tool-section scroll-mt-4">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
          <div className="grid gap-14 lg:grid-cols-[.62fr_1.38fr]">
            <div>
              <SectionDivider number="05">The mapping desk</SectionDivider>
              <h2 className="mt-8 font-display text-6xl leading-[.9] tracking-tight md:text-8xl">
                Enter the conditions.
              </h2>
              <p className="mt-8 max-w-md font-body text-lg leading-relaxed text-ink/65">
                The quality of the map depends on the quality of the inputs. Name what exists, what
                is missing, and what execution can realistically sustain.
              </p>
              <div className="mt-10 border-l border-gold pl-5 font-sans text-[9px] uppercase leading-loose tracking-[.18em] text-ink/55">
                <p>Frontend rule-based model</p>
                <p>Transparent conditional weights</p>
                <p>No certainty claims</p>
              </div>
            </div>

            <form className="mapping-form" onSubmit={submit}>
              <fieldset className="form-fieldset">
                <legend>01 / Mapping subject</legend>
                <div className="mapping-type-grid">
                  {mappingTypes.map((type) => (
                    <label key={type} className={input.type === type ? "selected" : ""}>
                      <input
                        type="radio"
                        name="mappingType"
                        value={type}
                        checked={input.type === type}
                        onChange={() => update("type", type)}
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="form-grid">
                <TextArea
                  label="Main thought or situation"
                  value={input.mainIdea}
                  onChange={(value) => update("mainIdea", value)}
                  placeholder="Describe what you are considering, building, or trying to understand."
                  required
                  wide
                />
                <TextArea
                  label="Desired future"
                  value={input.desiredFuture}
                  onChange={(value) => update("desiredFuture", value)}
                  placeholder="Describe the future you would like this direction to create."
                  required
                  wide
                />
                <TextArea
                  label="Current resources"
                  value={input.currentResources}
                  onChange={(value) => update("currentResources", value)}
                  placeholder="Skills, relationships, assets, time, knowledge."
                />
                <TextArea
                  label="Current constraints"
                  value={input.constraints}
                  onChange={(value) => update("constraints", value)}
                  placeholder="What currently limits the direction?"
                />
                <SelectField
                  label="Time horizon"
                  value={input.timeHorizon}
                  options={horizons}
                  onChange={(value) => update("timeHorizon", value as TimeHorizon)}
                />
                <TextArea
                  label="Biggest uncertainty"
                  value={input.uncertainty}
                  onChange={(value) => update("uncertainty", value)}
                  placeholder="Name the uncertainty that could distort your decisions."
                  wide
                />
              </div>

              <fieldset className="form-fieldset mt-10">
                <legend>02 / Execution conditions</legend>
                <div className="level-grid">
                  <LevelField label="Execution consistency" value={input.consistency} onChange={(value) => update("consistency", value)} />
                  <LevelField label="Network / support" value={input.networkSupport} onChange={(value) => update("networkSupport", value)} />
                  <LevelField label="Capital / resources" value={input.capitalResources} onChange={(value) => update("capitalResources", value)} />
                  <LevelField label="Skill readiness" value={input.skillReadiness} onChange={(value) => update("skillReadiness", value)} />
                </div>
              </fieldset>

              <div className="form-submit">
                <p>Outputs are strategic probability estimates based only on the inputs provided.</p>
                <div className="form-actions">
                  <button type="button" className="button-outline" onClick={reset}>Reset</button>
                  <button type="submit" className="button-solid">Generate probability map</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {report && (
        <section ref={reportRef} id="generated-report" className="bg-cream scroll-mt-4">
          <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
            <ProbabilityReport report={report} />
          </div>
        </section>
      )}
    </>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="form-control">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  wide = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  wide?: boolean;
}) {
  return (
    <label className={`form-control ${wide ? "wide" : ""}`}>
      <span>{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        rows={4}
      />
    </label>
  );
}

function LevelField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Level;
  onChange: (value: Level) => void;
}) {
  return (
    <fieldset className="level-field">
      <legend>{label}</legend>
      <div>
        {levels.map((level) => (
          <label key={level} className={value === level ? "selected" : ""}>
            <input
              type="radio"
              name={label}
              value={level}
              checked={value === level}
              onChange={() => onChange(level)}
            />
            <span>{level}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
