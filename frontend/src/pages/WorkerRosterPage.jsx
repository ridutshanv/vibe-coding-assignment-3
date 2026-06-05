import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Tabs from '../components/Tabs';
import { useApp } from '../context/AppContext';
import { formatDate, formatTime } from '../utils/dates';

const SWAP_REASONS = [
  'Personal commitment',
  'Illness',
  'Study / exam',
  'Transport issue',
  'Other',
];

export default function WorkerRosterPage() {
  const { user, business, shifts, workers, currentWorker, loadBusinesses, loadShifts, loadWorkers, dataService } =
    useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('roster');
  const [selectedShift, setSelectedShift] = useState('');
  const [reason, setReason] = useState('');
  const [colleague, setColleague] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const workerId = currentWorker?.id || '22222222-2222-2222-2222-222222222222';

  useEffect(() => {
    loadBusinesses().then((list) => {
      if (list[0]) {
        loadShifts(list[0].id);
        loadWorkers(list[0].id);
      }
    });
  }, [loadBusinesses, loadShifts, loadWorkers]);

  const myShifts = shifts.filter(
    (s) =>
      s.assigned_worker_id === workerId &&
      (s.status === 'published' || s.status === 'swap_requested')
  );

  const validateSwap = () => {
    const e = {};
    if (!selectedShift) e.shift = 'Select a shift to swap';
    if (!reason) e.reason = 'Select a reason';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSwap = async (ev) => {
    ev.preventDefault();
    if (!validateSwap()) return;
    setSubmitting(true);
    try {
      const fullReason = [
        reason,
        colleague ? `Nominated: ${colleague}` : null,
        note ? `Note: ${note}` : null,
      ]
        .filter(Boolean)
        .join(' — ');
      await dataService.createSwap({
        shift_id: selectedShift,
        requester_id: workerId,
        reason: fullReason,
      });
      navigate('/worker/swap-success');
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <AppHeader title="My shifts" role={user?.role} />
      <Tabs
        tabs={[
          { id: 'roster', label: 'My shifts' },
          { id: 'swap', label: 'Request swap' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'roster' && (
        <>
          <div className="shift-list">
            {myShifts.length === 0 ? (
              <div className="empty-state">
                No published shifts yet. Check back after your manager publishes the roster.
              </div>
            ) : (
              myShifts.map((s) => (
                <div key={s.id} className="shift-card">
                  <div className="shift-card__info">
                    <div className="shift-card__time">
                      {formatDate(s.shift_date)} · {formatTime(s.start_time)}–
                      {formatTime(s.end_time)}
                    </div>
                    <div className="shift-card__role">{s.role}</div>
                  </div>
                  <Badge status={s.status === 'published' ? 'confirmed' : s.status} />
                </div>
              ))
            )}
          </div>
          <div className="page-actions">
            <Button variant="secondary" onClick={() => navigate('/worker/availability')}>
              Edit availability
            </Button>
          </div>
        </>
      )}

      {tab === 'swap' && (
        <form onSubmit={handleSwap}>
          <div className="form-group">
            <label htmlFor="shift">Shift to swap</label>
            <select
              id="shift"
              value={selectedShift}
              onChange={(e) => setSelectedShift(e.target.value)}
              className={errors.shift ? 'error' : ''}
            >
              <option value="">Select a shift…</option>
              {myShifts.map((s) => (
                <option key={s.id} value={s.id}>
                  {formatDate(s.shift_date)} {formatTime(s.start_time)} — {s.role}
                </option>
              ))}
            </select>
            {errors.shift && <p className="error-text">{errors.shift}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="reason">Reason</label>
            <select
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className={errors.reason ? 'error' : ''}
            >
              <option value="">Select a reason…</option>
              {SWAP_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {errors.reason && <p className="error-text">{errors.reason}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="colleague">Nominate a colleague (optional)</label>
            <select
              id="colleague"
              value={colleague}
              onChange={(e) => setColleague(e.target.value)}
            >
              <option value="">No preference</option>
              {workers
                .filter((w) => w.id !== workerId)
                .map((w) => (
                  <option key={w.id} value={w.name}>
                    {w.name}
                  </option>
                ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="note">Note for manager (optional)</label>
            <textarea
              id="note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Any extra context…"
            />
          </div>
          {errors.form && <p className="error-text">{errors.form}</p>}
          <Button type="submit" disabled={submitting || myShifts.length === 0}>
            {submitting ? 'Submitting…' : 'Submit swap request'}
          </Button>
        </form>
      )}
    </>
  );
}
