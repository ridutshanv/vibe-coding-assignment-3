import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function CreateShiftPage() {
  const { user, business, workers, loadWorkers, saveShift } = useApp();
  const navigate = useNavigate();
  const [shiftDate, setShiftDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('14:00');
  const [role, setRole] = useState('Barista');
  const [assignedWorkerId, setAssignedWorkerId] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (business?.id) loadWorkers(business.id);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setShiftDate(tomorrow.toISOString().split('T')[0]);
  }, [business, loadWorkers]);

  const validate = () => {
    const e = {};
    if (!shiftDate) e.shiftDate = 'Date is required';
    if (!startTime) e.startTime = 'Start time is required';
    if (!endTime) e.endTime = 'End time is required';
    if (startTime >= endTime) e.endTime = 'End time must be after start time';
    if (!role.trim()) e.role = 'Role is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    await saveShift({
      shift_date: shiftDate,
      start_time: startTime,
      end_time: endTime,
      role: role.trim(),
      assigned_worker_id: assignedWorkerId || null,
      status: 'draft',
      notes: notes.trim() || null,
    });
    navigate('/manager/roster');
  };

  return (
    <>
      <AppHeader
        title="Create shift"
        role={user?.role}
        onBack={() => navigate('/manager/setup')}
      />
      <h1 className="page-title">Add a shift</h1>
      <p className="page-subtitle">Create a new shift for your team.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="shiftDate">Date</label>
          <input
            id="shiftDate"
            type="date"
            value={shiftDate}
            onChange={(e) => setShiftDate(e.target.value)}
            className={errors.shiftDate ? 'error' : ''}
          />
          {errors.shiftDate && <p className="error-text">{errors.shiftDate}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="startTime">Start time</label>
          <input
            id="startTime"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className={errors.startTime ? 'error' : ''}
          />
        </div>
        <div className="form-group">
          <label htmlFor="endTime">End time</label>
          <input
            id="endTime"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className={errors.endTime ? 'error' : ''}
          />
          {errors.endTime && <p className="error-text">{errors.endTime}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="role">Role</label>
          <input
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Barista, Floor, Kitchen…"
            className={errors.role ? 'error' : ''}
          />
        </div>
        <div className="form-group">
          <label htmlFor="worker">Assign worker (optional)</label>
          <select
            id="worker"
            value={assignedWorkerId}
            onChange={(e) => setAssignedWorkerId(e.target.value)}
          >
            <option value="">Open shift</option>
            {workers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} — {w.role}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any special instructions…"
          />
        </div>
        <div className="page-actions">
          <Button type="submit">Save &amp; review roster</Button>
        </div>
      </form>
    </>
  );
}
