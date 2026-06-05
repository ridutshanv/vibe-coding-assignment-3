import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { DAYS } from '../utils/dates';

export default function AvailabilityPage() {
  const { user, currentWorker, dataService } = useApp();
  const navigate = useNavigate();
  const [availability, setAvailability] = useState(
    Object.fromEntries(DAYS.map((d) => [d, false]))
  );
  const [saving, setSaving] = useState(false);

  const workerId = currentWorker?.id || '22222222-2222-2222-2222-222222222222';

  useEffect(() => {
    dataService.getAvailability(workerId).then((rows) => {
      if (rows.length > 0) {
        const map = Object.fromEntries(DAYS.map((d) => [d, false]));
        rows.forEach((r) => {
          map[r.day_of_week] = r.available;
        });
        setAvailability(map);
      }
    });
  }, [workerId, dataService]);

  const toggle = (day) => {
    setAvailability((prev) => ({ ...prev, [day]: !prev[day] }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const days = DAYS.map((d) => ({
        day_of_week: d,
        available: availability[d],
      }));
      await dataService.setAvailability(workerId, days);
      navigate('/worker/roster');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <AppHeader
        title="Availability"
        role={user?.role}
        onBack={() => navigate('/worker/details')}
      />
      <h1 className="page-title">When can you work?</h1>
      <p className="page-subtitle">
        Tap the days you&apos;re available. Your manager uses this to build the roster.
      </p>

      <div className="availability-grid">
        {DAYS.map((day) => (
          <button
            key={day}
            type="button"
            className={`availability-day${availability[day] ? ' availability-day--on' : ''}`}
            onClick={() => toggle(day)}
          >
            <span>{day}</span>
            <span>{availability[day] ? '✓' : '—'}</span>
          </button>
        ))}
      </div>

      <div className="page-actions">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving…' : 'Save & view roster'}
        </Button>
      </div>
    </>
  );
}
