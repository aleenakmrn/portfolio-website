export default function ProcessFlow({
  steps,
}: {
  steps: { title: string; body: string; artifacts: string[] }[];
}) {
  return (
    <div className="pf">
      <svg className="pf-band" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="pf-band-shape" d="M0 50 L250 5 L500 50 L250 95 Z" />
        <path className="pf-band-shape" d="M500 50 L750 5 L1000 50 L750 95 Z" />
        <line className="pf-band-mid" x1="500" y1="6" x2="500" y2="94" />
      </svg>

      <ol className="pf-steps">
        {steps.map((step, index) => (
          <li key={step.title} className="pf-step">
            <span className="pf-num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="pf-body">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <ul className="pf-artifacts" aria-label={`${step.title} deliverables`}>
                {step.artifacts.map((artifact) => (
                  <li key={artifact}>{artifact}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
