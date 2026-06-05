export default function PhoneShell({ children }) {
  return (
    <div className="phone-shell">
      <div className="phone-notch" aria-hidden="true" />
      <div className="phone-content">{children}</div>
    </div>
  );
}
