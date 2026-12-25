const steps = [
  { label: 'Read and understand the brief', time: '15 min', state: 'done' },
  { label: 'Gather initial resources', time: '30 min', state: 'done' },
  { label: 'Create a rough outline', time: '20 min', state: 'now' },
  { label: 'Break down into sections', time: '15 min', state: 'todo' },
  { label: 'Draft the opening', time: '25 min', state: 'todo' },
  { label: 'Check citations', time: '10 min', state: 'todo' },
];

export default function BlankTaskMockup() {
  return (
    <div
      className="ui-stage ui-stage-blank"
      role="img"
      aria-label="BLANK browser extension turning a research paper assignment into an action plan with one highlighted next step"
    >
      <div className="blank-window" aria-hidden="true">
        <div className="ui-topbar">
          <span className="ui-dots"><i /><i /><i /></span>
          <span className="ui-url">classroom.google.com/assignments/research-paper</span>
          <span className="blank-ext">BLANK <b>on</b></span>
        </div>

        <div className="blank-body">
          <div className="blank-main">
            <span className="blank-detect">● Detected as assignment <em>▾</em></span>
            <div className="blank-card">
              <div className="blank-card-head">
                <span className="blank-spark">
                  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                    <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" />
                  </svg>
                </span>
                <h4>Research Paper: Climate Change Impact</h4>
              </div>
              <p>
                A comprehensive paper exploring the effects of climate change on coastal
                ecosystems, requiring data analysis and academic sources.
              </p>
              <div className="blank-card-meta">
                <span>Due March 28, 2026</span>
                <span>3 of 8 steps done</span>
              </div>
              <div className="blank-card-progress"><i /></div>
              <div className="blank-calm">
                <b>One thing at a time.</b>
                <span>You&apos;re on step 3 of 8. Nothing else needs your attention right now.</span>
              </div>
            </div>
            <div className="blank-ghost">
              <span />
              <span />
              <span />
            </div>
          </div>

          <aside className="blank-side">
            <div className="blank-side-head">
              <span>Action plan</span>
              <em>3 / 8 complete</em>
            </div>
            <ul>
              {steps.map((step) => (
                <li key={step.label} className={step.state}>
                  <span className="blank-check" />
                  <span className="blank-step-label">{step.label}</span>
                  <em>{step.time}</em>
                </li>
              ))}
            </ul>
            <div className="blank-side-cta">
              {steps.find((step) => step.state === 'now')?.label}
              <span>Start · 20 min →</span>
            </div>
            <div className="blank-settings">View as roadmap · Adjust breakdown</div>
          </aside>
        </div>
      </div>
    </div>
  );
}
