export default function Card({ children, highlight }) {
  return (
    <div className={`card${highlight ? ' card--highlight' : ''}`}>{children}</div>
  );
}
