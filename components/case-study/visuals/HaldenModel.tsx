const SCALE_MAX = 20000;

const BARS = [
  { label: 'Bank balance', note: 'What the bank shows today', value: 18400, high: 18400, low: 0, kind: 'total' },
  { label: 'Tax set-aside', note: 'Already owed', value: 4200, high: 18400, low: 14200, kind: 'down' },
  { label: 'Committed costs', note: 'Rent, contractors, tools', value: 6100, high: 14200, low: 8100, kind: 'down' },
  { label: 'Buffer', note: 'For quiet weeks', value: 2500, high: 8100, low: 5600, kind: 'down' },
  { label: 'Safe to spend', note: 'Pay yourself', value: 5600, high: 5600, low: 0, kind: 'result' },
];

function money(value: number) {
  const formatted = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `£${formatted}`;
}

function level(value: number) {
  return (value / SCALE_MAX) * 100;
}

export default function HaldenModel() {
  return (
    <div className="hm">
      <p className="sr-only">
        Waterfall chart: £18,400 in the bank, minus £4,200 tax set-aside, minus £6,100 committed costs and a
        £2,500 buffer, leaves £5,600 safe to spend.
      </p>

      <div className="hm-plot">
        {BARS.map((bar, index) => (
          <div key={bar.label} className="hm-col">
            <span className={`hm-amount hm-amount-${bar.kind}`}>
              {bar.kind === 'down' ? `−${money(bar.value)}` : money(bar.value)}
            </span>
            <div className="hm-track" aria-hidden="true">
              {index > 0 && <span className="hm-link" style={{ top: `${100 - level(bar.high)}%` }} />}
              <span
                className={`hm-bar hm-bar-${bar.kind}`}
                style={{ top: `${100 - level(bar.high)}%`, height: `${level(bar.high) - level(bar.low)}%` }}
              />
            </div>
            <div className="hm-label">
              <b>{bar.label}</b>
              <span>{bar.note}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="hm-foot">Recalculated daily from invoices, bills and the tax calendar.</p>
    </div>
  );
}
