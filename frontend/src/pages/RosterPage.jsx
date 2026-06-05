import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import Badge from '../components/Badge';
import WeekGrid from '../components/WeekGrid';
import { useApp } from '../context/AppContext';
import { formatDate, formatTime } from '../utils/dates';

export default function RosterPage() {
  const { user, business, shifts, workers, loadShifts, loadWorkers, publishRoster } =
    useApp();
  const navigate = useNavigate();
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    if (business?.id) {
      loadShifts(business.id);
      loadWorkers(business.id);
    }
  }, [business, loadShifts, loadWorkers]);

  const workerName = (id) =>
    workers.find((w) => w.id === id)?.name || 'Unassigned';

  const draftCount = shifts.filter((s) => s.status === 'draft').length;

  const handlePublish = async () => {
    setPublishing(true);
    try {
      const result = await publishRoster();
      navigate('/manager/success', { state: { published: result.published } });
    } finally {
      setPublishing(false);
    }
  };

  const sortedShifts = [...shifts].sort((a, b) =>
    a.shift_date.localeCompare(b.shift_date)
  );

  return (
    <>
      <AppHeader
        title="Weekly roster"
        role={user?.role}
        onBack={() => navigate('/manager/create-shift')}
      />
      <h1 className="page-title">Review &amp; publish</h1>
      <p className="page-subtitle">
        Check coverage for the week, then publish to your team.
      </p>

      <WeekGrid shifts={shifts} workers={workers} />

      <div className="shift-list">
        {sortedShifts.length === 0 ? (
          <div className="empty-state">No shifts yet. Create one to get started.</div>
        ) : (
          sortedShifts.map((s) => (
            <div key={s.id} className="shift-card">
              <div className="shift-card__info">
                <div className="shift-card__time">
                  {formatDate(s.shift_date)} · {formatTime(s.start_time)}–
                  {formatTime(s.end_time)}
                </div>
                <div className="shift-card__role">
                  {s.role} — {workerName(s.assigned_worker_id)}
                </div>
              </div>
              <Badge
                status={
                  !s.assigned_worker_id && s.status === 'draft'
                    ? 'unfilled'
                    : s.status
                }
              />
            </div>
          ))
        )}
      </div>

      <div className="page-actions">
        <Button variant="secondary" onClick={() => navigate('/manager/create-shift')}>
          Add shift
        </Button>
        <Button onClick={handlePublish} disabled={publishing || draftCount === 0}>
          {publishing
            ? 'Publishing…'
            : `Publish${draftCount > 0 ? ` (${draftCount})` : ''}`}
        </Button>
      </div>
    </>
  );
}
