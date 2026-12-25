const STAGES = [
  {
    num: '01',
    name: 'The match',
    note: 'Weeks 1–2',
    script: '“I’ve never felt this way so fast. You’re different.”',
    move: 'Fast, intense affection before any trust is earned.',
    help: 'Learn the playbook',
    helpNote: 'Lesson 1 maps the five moves every romance scam makes.',
  },
  {
    num: '02',
    name: 'Love bombing',
    note: 'Week 3',
    script: '“Let’s move off the app — I want you all to myself.”',
    move: 'A quick move to a private channel, away from help.',
    help: 'Spot the script',
    helpNote: 'Lesson 2 names the lines just before they land.',
  },
  {
    num: '03',
    name: 'The ask',
    note: 'Week 5',
    script: '“I’m stuck at the airport. Can you send €800?”',
    move: 'A sudden emergency, always in cash or gift cards.',
    help: 'Practise the ask',
    helpNote: 'A simulated request lets learners reply before it’s real.',
  },
  {
    num: '04',
    name: 'Isolation',
    note: 'Week 6',
    script: '“Your family won’t understand us. Keep this between us.”',
    move: 'Cutting off the people who would raise a flag.',
    help: 'Ask the community',
    helpNote: 'A peer hub where “does this sound right?” is normal.',
  },
  {
    num: '05',
    name: 'The silence',
    note: 'After the money',
    script: '“I’ll pay you back, I promise. Please don’t tell anyone.”',
    move: 'Shame closes the door once the money is gone.',
    help: 'Report without shame',
    helpNote: 'Warm, practical next steps — never a lecture.',
  },
];

export default function OtterEscalation() {
  return (
    <div className="oe">
      <div className="oe-head" aria-hidden="true">
        <span>The scammer’s script</span>
        <span>Where Otter Wise steps in</span>
      </div>

      <ol className="oe-rows">
        {STAGES.map((stage, index) => (
          <li key={stage.num} className="oe-row">
            <div className="oe-stage">
              <span className="oe-num">{stage.num}</span>
              <b>{stage.name}</b>
              <span className="oe-note">{stage.note}</span>
              <span className="sr-only">Escalation: {index + 1} of 5.</span>
              <span className="oe-meter" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((step) => (
                  <i key={step} className={step <= index ? 'is-on' : undefined} />
                ))}
              </span>
            </div>

            <div className="oe-script">
              <blockquote>{stage.script}</blockquote>
              <p>{stage.move}</p>
            </div>

            <div className="oe-help">
              <span className="oe-tag">{stage.help}</span>
              <p>{stage.helpNote}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
