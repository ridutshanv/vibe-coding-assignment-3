export default function AppHeader({ title, role, onBack }) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        {onBack ? (
          <button type="button" className="app-header__back" onClick={onBack}>
            ← Back
          </button>
        ) : (
          <>
            <div className="app-header__logo">S</div>
            <div>
              <div className="app-header__title">{title || 'ShiftSync'}</div>
              {role && (
                <div className="app-header__role">
                  {role === 'manager' ? 'Manager' : 'Worker'}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
}
