const WALL_WIDTHS = [96, 100, 78, 100, 88, 64, 100, 92, 74, 100, 84, 58, 100, 90, 70, 98];
const WALL_STRONG = new Set([1, 5, 10, 14]);

const PHASES = [
  { num: '01', name: 'Plan', steps: '3 micro-steps' },
  { num: '02', name: 'Draft', steps: '6 micro-steps' },
  { num: '03', name: 'Finalise', steps: '4 micro-steps' },
];

const LADDER = [
  { label: 'Highlight every verb in the question', time: '5 min' },
  { label: 'Write three rough bullet answers', time: '10 min' },
  { label: 'Pick one bullet to expand', time: '15 min' },
  { label: 'Read your opening paragraph aloud', time: '10 min' },
];

export default function BlankBreakdown() {
  return (
    <div className="bb">
      <div className="bb-col">
        <span className="bb-kicker">How it arrives</span>
        <div className="bb-brief">
          <div className="bb-brief-head">
            <b>Essay · 40% of grade</b>
            <span>Due 11:59pm</span>
          </div>
          <div className="bb-wall" aria-hidden="true">
            {WALL_WIDTHS.map((width, index) => (
              <span
                key={index}
                className={WALL_STRONG.has(index) ? 'is-strong' : undefined}
                style={{ width: `${width}%` }}
              />
            ))}
          </div>
          <div className="bb-brief-foot">
            <span>Rubric</span>
            <span>2,500 words</span>
            <span>4 resources</span>
            <span>Turnitin</span>
          </div>
        </div>
        <p className="bb-note">Every deadline, resource and rubric line, all at once.</p>
      </div>

      <span className="bb-arrow" aria-hidden="true">
        →
      </span>

      <div className="bb-col">
        <span className="bb-kicker">BLANK breaks it down</span>
        <ol className="bb-phases">
          {PHASES.map((phase) => (
            <li key={phase.num}>
              <span>{phase.num}</span>
              <b>{phase.name}</b>
              <em>{phase.steps}</em>
            </li>
          ))}
        </ol>
        <p className="bb-note">13 micro-steps in total — shown one at a time.</p>
      </div>

      <span className="bb-arrow" aria-hidden="true">
        →
      </span>

      <div className="bb-col">
        <span className="bb-kicker">What you see today</span>
        <div className="bb-ladder">
          <div className="bb-next">
            <span className="bb-next-tag">Start here · 2 min</span>
            <b>Copy the essay title into a blank page</b>
          </div>
          <ul className="bb-steps">
            {LADDER.map((step) => (
              <li key={step.label}>
                <i aria-hidden="true" />
                <span>{step.label}</span>
                <em>{step.time}</em>
              </li>
            ))}
          </ul>
          <div className="bb-ladder-foot">
            <span>Phase 1 · Plan</span>
            <span>1 of 13 done</span>
          </div>
        </div>
      </div>
    </div>
  );
}
