import { getWeekDates, getShiftPeriod, formatTime } from '../utils/dates';

export default function WeekGrid({ shifts, workers = [] }) {
  const week = getWeekDates();

  const workerName = (id) =>
    workers.find((w) => w.id === id)?.name?.split(' ')[0] || 'Open';

  return (
    <div className="week-grid">
      <div className="week-grid__header">
        {week.map((d) => (
          <div key={d.label} className="week-grid__day-label">
            {d.label}
          </div>
        ))}
      </div>
      <div className="week-grid__cells">
        {week.map((d) => {
          const dayShifts = shifts.filter((s) => s.shift_date === d.dateStr);
          return (
            <div
              key={d.dateStr}
              className={`week-grid__cell${d.isToday ? ' week-grid__cell--today' : ''}`}
            >
              <div
                className={`week-grid__date${d.isToday ? ' week-grid__date--today' : ''}`}
              >
                {d.date.getDate()}
              </div>
              {dayShifts.map((s) => (
                <span
                  key={s.id}
                  className={`week-grid__pill week-grid__pill--${getShiftPeriod(s.start_time)}`}
                  title={`${s.role} ${formatTime(s.start_time)}`}
                >
                  {workerName(s.assigned_worker_id)}
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <div className="legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: 'var(--color-morning)' }} />
          Morning
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: 'var(--color-afternoon)' }} />
          Afternoon
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: 'var(--color-evening)' }} />
          Evening
        </span>
      </div>
    </div>
  );
}
