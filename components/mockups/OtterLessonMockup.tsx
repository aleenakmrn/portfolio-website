export default function OtterLessonMockup() {
  return (
    <div
      className="ui-stage ui-stage-otter"
      role="img"
      aria-label="Otter Wise lesson screen showing a romance scam chat scenario, feedback on the correct answer and a peer support note"
    >
      <div className="otter-screen" aria-hidden="true">
        <header className="otter-head">
          <span className="otter-progress">
            <i className="on" /><i className="on" /><i className="on" /><i /><i /><i />
          </span>
          <span>Lesson 3 of 6 · 4 min</span>
        </header>

        <div className="otter-grid">
          <div className="otter-lesson">
            <span className="otter-kicker">Spot the red flag</span>
            <h4>&ldquo;My card was frozen overseas. Can you help with a gift card?&rdquo;</h4>
            <div className="otter-chat">
              <div className="otter-bubble them">
                <span>Daniel · met 3 weeks ago</span>
                <p>
                  I love talking to you. I just need one favour before my flight home. It&apos;s
                  urgent.
                </p>
              </div>
              <div className="otter-bubble me">
                <span>You</span>
                <p>I don&apos;t feel comfortable sending gift cards.</p>
              </div>
            </div>
            <div className="otter-options">
              <span className="chosen">That&apos;s a red flag <b>✓</b></span>
              <span>Sounds normal</span>
            </div>
          </div>

          <aside className="otter-feedback">
            <span className="otter-good">Correct — well spotted</span>
            <p>
              Gift cards are untraceable and one of the most common requests in romance scams.
              No genuine emergency needs one.
            </p>
            <div className="otter-flag">
              <b>Red flag #3</b>
              <span>Urgency + untraceable payment</span>
            </div>
            <div className="otter-community">
              <div className="otter-faces">
                <i>R</i><i>M</i><i>J</i><i>+9</i>
              </div>
              <div>
                <b>You&apos;re not alone</b>
                <span>12 people flagged this script this week.</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
