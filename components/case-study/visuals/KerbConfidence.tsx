const STAGES = [
  { name: 'Plan route', before: 3.2, kerb: 4.9 },
  { name: 'Leave home', before: 2.8, kerb: 4.7 },
  { name: 'Find entrance', before: 2.0, kerb: 4.2, flag: 'Last 100 m' },
  { name: 'Platform & lift', before: 2.4, kerb: 4.5 },
  { name: 'Change trains', before: 2.2, kerb: 4.4 },
  { name: 'Arrive', before: 3.0, kerb: 4.9 },
];

const TICKS = [1, 2, 3, 4, 5];

function scale(value: number) {
  return (value / 5) * 100;
}

export default function KerbConfidence() {
  return (
    <div className="kc">
      <div className="kc-head">
        <div className="kc-legend">
          <span>
            <i className="kc-dot" aria-hidden="true" /> Typical transit app
          </span>
          <span>
            <i className="kc-dot kc-dot-kerb" aria-hidden="true" /> Kerb
          </span>
        </div>
        <span className="kc-unit">Self-rated confidence · 1–5</span>
      </div>

      <div className="kc-chart">
        <div className="kc-ticks" aria-hidden="true">
          {TICKS.map((tick) => (
            <span key={tick} style={{ bottom: `${scale(tick)}%` }}>
              {tick}
            </span>
          ))}
        </div>

        <div className="kc-main">
          <div className="kc-grid" aria-hidden="true">
            {TICKS.map((tick) => (
              <span key={tick} style={{ bottom: `${scale(tick)}%` }} />
            ))}
          </div>

          <ol className="kc-stages">
            {STAGES.map((stage) => (
              <li key={stage.name} className="kc-stage">
                <div className="kc-track">
                  <span className="kc-lolli kc-lolli-before">
                    <span className="kc-stem" style={{ height: `${scale(stage.before)}%` }} />
                    <span className="kc-mark" style={{ bottom: `${scale(stage.before)}%` }} />
                  </span>
                  <span className="kc-lolli kc-lolli-kerb">
                    <span className="kc-stem" style={{ height: `${scale(stage.kerb)}%` }} />
                    <span className="kc-mark" style={{ bottom: `${scale(stage.kerb)}%` }} />
                  </span>
                </div>
                <div className="kc-labels">
                  <b>{stage.name}</b>
                  <span className="kc-values">
                    {stage.before.toFixed(1)} <em>→ {stage.kerb.toFixed(1)}</em>
                  </span>
                  {stage.flag && <span className="kc-flag">{stage.flag}</span>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="kc-foot">
        <div className="kc-stat">
          <span>Average confidence · today’s apps</span>
          <b>2.6 / 5</b>
        </div>
        <div className="kc-stat is-kerb">
          <span>Average confidence · with Kerb</span>
          <b>4.6 / 5</b>
        </div>
      </div>
    </div>
  );
}
