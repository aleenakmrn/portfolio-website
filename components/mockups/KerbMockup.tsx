export default function KerbMockup() {
  return (
    <div
      className="ui-stage ui-stage-kerb"
      role="img"
      aria-label="Kerb app showing step-free route options with lift status and an accessible station entrance screen"
    >
      <div className="kerb-phones" aria-hidden="true">
        <div className="kerb-phone">
          <div className="kerb-status"><span>9:41</span><span>● ● ●</span></div>
          <header className="kerb-head">
            <span className="kerb-back">←</span>
            <div>
              <small>To Central Library</small>
              <b>Step-free routes</b>
            </div>
          </header>

          <div className="kerb-route selected">
            <div className="kerb-route-top">
              <b>24 min</b>
              <span className="kerb-badge">Step-free</span>
            </div>
            <div className="kerb-line">
              <span className="dot filled" />
              <span className="line" />
              <span className="dot" />
              <span className="line" />
              <span className="dot" />
            </div>
            <div className="kerb-stops">
              <span><b>Oakwood</b><em>Accessible entrance · 120 m</em></span>
              <span><b>King&apos;s Cross</b><em>Change here · lift open</em></span>
              <span><b>Central Library</b><em>Step-free exit · 80 m</em></span>
            </div>
          </div>

          <div className="kerb-route muted">
            <div className="kerb-route-top">
              <b>21 min</b>
              <span className="kerb-badge outlined">1 staircase</span>
            </div>
            <small>Not step-free · 18 steps at King&apos;s Cross</small>
          </div>

          <nav className="kerb-tabs">
            <span className="on">Routes</span>
            <span>Stations</span>
            <span>Saved</span>
          </nav>
        </div>

        <div className="kerb-phone kerb-phone-b">
          <div className="kerb-status"><span>9:41</span><span>● ● ●</span></div>
          <header className="kerb-head">
            <span className="kerb-back">←</span>
            <div>
              <small>Station</small>
              <b>Oakwood</b>
            </div>
          </header>

          <div className="kerb-station">
            <span className="kerb-badge">Step-free</span>
            <b>Accessible entrance</b>
            <p>Bedford Road exit · 42 m from platform · automatic doors</p>
          </div>

          <div className="kerb-statusrow">
            <span className="kerb-live" />
            <div>
              <b>Lift to platform: open</b>
              <em>Updated 4 minutes ago</em>
            </div>
          </div>

          <div className="kerb-statusrow unknown">
            <span className="kerb-live" />
            <div>
              <b>Lift to street: unknown</b>
              <em>No live data · call station</em>
            </div>
          </div>

          <div className="kerb-guidance">
            <b>Voice guidance is on</b>
            <span>Haptic cues at each change</span>
          </div>

          <div className="kerb-start">Start guidance →</div>
        </div>
      </div>
    </div>
  );
}
