const weeks = [
  { label: 'W1', height: 44 },
  { label: 'W2', height: 62 },
  { label: 'W3', height: 54 },
  { label: 'W4', height: 88, active: true },
  { label: 'W5', height: 70 },
  { label: 'W6', height: 40 },
];

const invoices = [
  { client: 'Studio Mono', amount: '$4,200', status: 'Paid', tone: 'paid' },
  { client: 'Kallos Design', amount: '$1,850', status: 'Overdue 6d', tone: 'overdue' },
  { client: 'Foundry Co.', amount: '$3,100', status: 'Sent', tone: 'sent' },
  { client: 'Northlight', amount: '$2,400', status: 'Due in 4d', tone: 'sent' },
];

export default function HaldenMockup() {
  return (
    <div
      className="ui-stage ui-stage-halden"
      role="img"
      aria-label="Halden dashboard showing $18,420 safe to spend, a six-week cashflow forecast and four open invoices"
    >
      <div className="halden-window" aria-hidden="true">
        <aside className="halden-rail">
          <span className="halden-mark">H</span>
          <nav>
            <span className="active">Overview</span>
            <span>Invoices</span>
            <span>Clients</span>
            <span>Forecast</span>
          </nav>
          <span className="halden-avatar">MA</span>
        </aside>

        <div className="halden-main">
          <header className="halden-head">
            <div>
              <span className="halden-eyebrow">Studio North · March</span>
              <h4>Good morning, Maya</h4>
            </div>
            <span className="halden-cta">+ New invoice</span>
          </header>

          <section className="halden-hero">
            <div className="halden-hero-top">
              <span>Safe to spend</span>
              <em>How is this calculated?</em>
            </div>
            <strong>$18,420</strong>
            <div className="halden-bar"><i /></div>
            <div className="halden-bar-labels">
              <span>14 weeks of runway</span>
              <span>$11,280 set aside for tax &amp; bills</span>
            </div>
          </section>

          <div className="halden-cols">
            <section className="halden-card halden-forecast">
              <header>
                <span>Next six weeks</span>
                <em>Forecast</em>
              </header>
              <div className="halden-bars">
                {weeks.map((week) => (
                  <div className={week.active ? 'halden-bar-col active' : 'halden-bar-col'} key={week.label}>
                    <i style={{ height: `${week.height}%` }} />
                    <span>{week.label}</span>
                  </div>
                ))}
              </div>
              <div className="halden-forecast-note">
                <b>W4 is your tightest week.</b>
                <span>Hold $2,100 until the Kallos invoice clears.</span>
              </div>
            </section>

            <section className="halden-card halden-invoices">
              <header>
                <span>Invoices</span>
                <em>4 invoices · $11,550</em>
              </header>
              <ul>
                {invoices.map((invoice) => (
                  <li key={invoice.client}>
                    <b>{invoice.client}</b>
                    <span>{invoice.amount}</span>
                    <em className={`halden-pill ${invoice.tone}`}>{invoice.status}</em>
                  </li>
                ))}
              </ul>
              <span className="halden-remind">Send reminder for Kallos Design →</span>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
