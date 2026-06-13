export type MappingType =
  | "Thought"
  | "Vision"
  | "Family Direction"
  | "Partnership"
  | "Career Path"
  | "Institution/Business";

export type Level = "Low" | "Medium" | "High";
export type TimeHorizon = "3 months" | "6 months" | "1 year" | "3 years" | "5 years" | "10 years";

export type MappingInput = {
  type: MappingType;
  mainIdea: string;
  desiredFuture: string;
  currentResources: string;
  constraints: string;
  timeHorizon: TimeHorizon;
  consistency: Level;
  networkSupport: Level;
  capitalResources: Level;
  skillReadiness: Level;
  uncertainty: string;
};

export type Scenario = {
  title: string;
  probability: number;
  summary: string;
  increases: string;
  reduces: string;
  kind: "practical" | "adaptive" | "institutional" | "risk";
};

export type MappingReport = {
  input: MappingInput;
  generatedAt: string;
  inputReadiness: number;
  coreThoughtSummary: string;
  primaryPossibility: Scenario;
  secondaryPossibilities: Scenario[];
  scenarios: Scenario[];
  thoughtGap: string;
  probabilityChangers: string[];
  riskPath: string;
  bestFirstMove: string;
  longTermForm: string;
};

export const initialMappingInput: MappingInput = {
  type: "Vision",
  mainIdea: "",
  desiredFuture: "",
  currentResources: "",
  constraints: "",
  timeHorizon: "3 years",
  consistency: "Medium",
  networkSupport: "Medium",
  capitalResources: "Medium",
  skillReadiness: "Medium",
  uncertainty: "",
};

const levelValue: Record<Level, number> = { Low: 1, Medium: 2, High: 3 };
const horizonValue: Record<TimeHorizon, number> = {
  "3 months": 1,
  "6 months": 2,
  "1 year": 3,
  "3 years": 4,
  "5 years": 5,
  "10 years": 6,
};

const longTermForms: Record<MappingType, string> = {
  Thought: "a durable body of work, method, or intellectual practice",
  Vision: "a repeatable initiative with a clear operating model",
  "Family Direction": "a shared family culture expressed through routines, commitments, and inherited norms",
  Partnership: "a durable partnership with explicit roles, governance, and mutual accountability",
  "Career Path": "a distinctive professional position supported by accumulated evidence, skill, and relationships",
  "Institution/Business": "an institution or business able to preserve its purpose beyond any single founder",
};

const firstMoves: Record<MappingType, string> = {
  Thought: "Write a one-page thesis naming the claim, intended audience, evidence, and smallest credible test.",
  Vision: "Define a 30-day pilot with one measurable outcome, one owner, and a fixed review date.",
  "Family Direction": "Hold a structured family conversation and agree on one weekly practice that expresses the desired direction.",
  Partnership: "Create a written alignment memo covering purpose, roles, decision rights, and the first shared milestone.",
  "Career Path": "Choose one proof-of-capability project that can be completed and shown within 30 days.",
  "Institution/Business": "Draft a founding brief defining purpose, constituency, operating model, and the smallest viable offer.",
};

function normalize(values: number[]) {
  const total = values.reduce((sum, value) => sum + value, 0);
  const rounded = values.map((value) => Math.round((value / total) * 100));
  rounded[0] += 100 - rounded.reduce((sum, value) => sum + value, 0);
  return rounded;
}

function clean(value: string) {
  return value.trim().replace(/[.!?]+$/, "");
}

export function generateMappingReport(input: MappingInput): MappingReport {
  const coreThought = clean(input.mainIdea);
  const desiredFuture = clean(input.desiredFuture);
  const resources = clean(input.currentResources);
  const constraints = clean(input.constraints);
  const horizon = horizonValue[input.timeHorizon];
  const constraintStrength = constraints ? Math.min(3, 1 + Math.ceil(constraints.length / 85)) : 0;

  // Each path begins with a neutral base. Inputs move weights transparently before normalization.
  let practicalWeight = 30;
  let adaptiveWeight = 28;
  let institutionalWeight = 20;
  let riskWeight = 22;

  practicalWeight += levelValue[input.consistency] * 8;
  practicalWeight += levelValue[input.skillReadiness] * 5;
  adaptiveWeight += input.skillReadiness === "Low" ? 10 : 4;
  adaptiveWeight += input.consistency === "Medium" ? 5 : 0;
  institutionalWeight += levelValue[input.networkSupport] * 8;
  institutionalWeight += horizon >= 4 ? horizon * 4 : 0;
  riskWeight += input.consistency === "Low" ? 18 : input.consistency === "Medium" ? 7 : 0;
  riskWeight += input.skillReadiness === "Low" ? 12 : 0;
  riskWeight += constraintStrength * 5;

  // Low capital changes speed and route, not whether the direction remains possible.
  if (input.capitalResources === "Low") {
    practicalWeight -= 7;
    adaptiveWeight += 7;
  } else if (input.capitalResources === "High") {
    practicalWeight += 8;
    institutionalWeight += 5;
  }

  const probabilities = normalize([practicalWeight, adaptiveWeight, institutionalWeight, riskWeight]);
  const unsortedScenarios: Scenario[] = [
    {
      kind: "practical",
      title: "Practical realization",
      probability: probabilities[0],
      summary: `The thought becomes a tangible, functioning version of the desired future within ${input.timeHorizon}, shaped primarily by execution consistency and skill readiness.`,
      increases: "High execution consistency, a measurable first test, and visible evidence of value.",
      reduces: "Unclear priorities, weak skill application, or waiting for ideal conditions.",
    },
    {
      kind: "adaptive",
      title: "Adaptive evolution",
      probability: probabilities[1],
      summary: "The original direction changes form as evidence arrives, producing a smaller, slower, or different outcome that preserves its underlying purpose.",
      increases: "Fast learning, willingness to revise the method, and capital-efficient experimentation.",
      reduces: "Attachment to the first form of the idea or failure to learn from early signals.",
    },
    {
      kind: "institutional",
      title: "Partnership or institutional form",
      probability: probabilities[2],
      summary: `The direction attracts people, governance, and repeated practices until it becomes ${longTermForms[input.type]}.`,
      increases: "Strong network support, a longer time horizon, and explicit governance.",
      reduces: "Founder dependence, unclear roles, or insufficient trust and constituency.",
    },
    {
      kind: "risk",
      title: "Drift or stalled potential",
      probability: probabilities[3],
      summary: "The thought remains meaningful but does not acquire enough structure, capability, or repeated action to become durable.",
      increases: "Strong constraints, inconsistent execution, and unresolved learning gaps.",
      reduces: "A smaller scope, explicit accountability, and a near-term proof point.",
    },
  ];
  const scenarios = unsortedScenarios.sort((a, b) => b.probability - a.probability);

  const inputReadiness = Math.round(
    (((levelValue[input.consistency] +
      levelValue[input.networkSupport] +
      levelValue[input.capitalResources] +
      levelValue[input.skillReadiness]) -
      4) /
      8) *
      100,
  );

  const thoughtGap =
    input.skillReadiness === "Low"
      ? `The dominant thought gap is a learning gap. Before the desired future can become probable, the direction needs a defined capability-building path and a small setting in which to practice it.`
      : coreThought && desiredFuture
        ? `The central gap is translation: converting "${coreThought}" into observable commitments that can credibly produce "${desiredFuture}."`
        : "The central gap is definition. The desired future and its evidence of progress need to be made more explicit.";

  const capitalChanger =
    input.capitalResources === "Low"
      ? "Use a smaller, capital-light first version. Low capital reduces speed, but it does not remove the possibility."
      : "Allocate capital against a defined milestone rather than general activity.";
  const networkChanger =
    input.networkSupport === "High"
      ? "Use the existing network to create distribution, accountability, and institutional legitimacy."
      : "Build a small circle of committed supporters before attempting broader scale.";

  return {
    input,
    generatedAt: new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    inputReadiness,
    coreThoughtSummary: desiredFuture
      ? `${coreThought}. The desired future is ${desiredFuture.toLowerCase()}.`
      : coreThought,
    primaryPossibility: scenarios[0],
    secondaryPossibilities: scenarios.slice(1),
    scenarios,
    thoughtGap,
    probabilityChangers: [
      `Move execution consistency from ${input.consistency.toLowerCase()} toward high through a fixed weekly operating rhythm.`,
      networkChanger,
      capitalChanger,
      resources
        ? `Concentrate the resources already available: ${resources}.`
        : "Name the resources already available before seeking additional capacity.",
      input.skillReadiness === "Low"
        ? "Create a deliberate learning plan and produce one proof of skill before increasing scope."
        : "Convert existing skill readiness into visible evidence and repeatable practice.",
      `Break the ${input.timeHorizon} horizon into a 30-day evidence milestone.`,
    ],
    riskPath: constraints
      ? `The clearest risk path begins with the stated constraint: ${constraints}. If it remains undesigned around, it can turn delay into drift and make activity appear more consequential than it is.`
      : "The clearest risk path is unexamined friction. Without naming the dominant constraint, the direction may confuse effort with changed probability.",
    bestFirstMove:
      constraintStrength >= 2
        ? `${firstMoves[input.type]} Design it explicitly around the strongest current constraint rather than postponing until the constraint disappears.`
        : firstMoves[input.type],
    longTermForm: `With evidence, revision, and repeated execution, the direction could become ${longTermForms[input.type]}. The institutional possibility rises most when support, governance, and time horizon expand together.`,
  };
}

export function reportToText(report: MappingReport) {
  const scenarioText = report.scenarios
    .map(
      (scenario) =>
        `${scenario.title} - ${scenario.probability}% strategic probability estimate\n${scenario.summary}\nIncreases: ${scenario.increases}\nReduces: ${scenario.reduces}`,
    )
    .join("\n\n");

  return `THE DOWNSTREAM OF THOUGHT - PROBABILISTIC MAP
Generated ${report.generatedAt}

CORE THOUGHT SUMMARY
${report.coreThoughtSummary}

PRIMARY DOWNSTREAM POSSIBILITY
${report.primaryPossibility.title} - ${report.primaryPossibility.probability}% strategic probability estimate

SECONDARY DOWNSTREAM POSSIBILITIES
${report.secondaryPossibilities.map((scenario) => `- ${scenario.title}: ${scenario.probability}%`).join("\n")}

PROBABILITY MAP
${scenarioText}

THOUGHT GAP
${report.thoughtGap}

PROBABILITY CHANGERS
${report.probabilityChangers.map((item) => `- ${item}`).join("\n")}

RISK PATH
${report.riskPath}

BEST FIRST MOVE
${report.bestFirstMove}

LONG-TERM FORM
${report.longTermForm}

These percentages are strategic probability estimates, not scientific certainty or predictions.`;
}
