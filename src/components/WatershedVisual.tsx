import { stages } from "../data";

export function WatershedVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`watershed ${compact ? "compact" : ""}`}>
      <div className="watershed-heading">
        <span>Source</span>
        <span>Descent / materialization</span>
        <span>Return / formation</span>
      </div>
      <div className="watershed-line">
        <svg viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden="true">
          <path className="flow-shadow" d="M15 35 C220 35 290 320 590 320 C880 320 980 35 1185 35" />
          <path className="flow" d="M15 35 C220 35 290 320 590 320 C880 320 980 35 1185 35" />
          <circle cx="15" cy="35" r="5" />
          <circle cx="590" cy="320" r="5" />
          <circle cx="1185" cy="35" r="5" />
        </svg>
        <div className="flow-word source">Thought</div>
        <div className="flow-word base">Institution</div>
        <div className="flow-word return">New thought</div>
        {!compact && stages.slice(1, 8).map((stage, i) => (
          <span key={stage.title} className={`flow-stage flow-stage-${i + 1}`}>{stage.title}</span>
        ))}
      </div>
      <div className="watershed-caption">
        <p>Ideas become structures.</p>
        <p>Structures become the conditions of future ideas.</p>
      </div>
    </div>
  );
}
