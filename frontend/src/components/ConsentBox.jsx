export default function ConsentBox({ checked, onChange, error }) {
  return (
    <div className="consent-box">
      <div className="consent-box__title">Your privacy matters</div>
      <div className="consent-box__text">
        <p>ShiftSync collects only the information needed to manage your shifts:</p>
        <ul>
          <li>
            <strong>What we collect:</strong> your name, mobile number, role, and
            preferred hours.
          </li>
          <li>
            <strong>Who can see it:</strong> only your manager at this business — not
            other workers or third parties.
          </li>
          <li>
            <strong>Why:</strong> to build your roster and contact you about shift
            changes.
          </li>
          <li>
            <strong>We will never sell your data</strong> to advertisers or third
            parties.
          </li>
        </ul>
      </div>
      <label className="consent-box__checkbox">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>
          I understand what data is collected and give my consent for ShiftSync to
          store my details for shift management.
        </span>
      </label>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
