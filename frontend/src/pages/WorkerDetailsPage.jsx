import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import ConsentBox from '../components/ConsentBox';
import { useApp } from '../context/AppContext';

export default function WorkerDetailsPage() {
  const { user, business, loadBusinesses, saveWorker } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState('');
  const [maxHours, setMaxHours] = useState(25);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadBusinesses();
  }, [loadBusinesses]);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!mobile.trim()) e.mobile = 'Mobile number is required';
    else if (!/^04\d{8}$/.test(mobile.replace(/\s/g, '')))
      e.mobile = 'Enter a valid Australian mobile (04XX XXX XXX)';
    if (!role.trim()) e.role = 'Role is required';
    if (!consent) e.consent = 'You must give consent before continuing';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    await saveWorker({
      name: name.trim(),
      mobile: mobile.trim(),
      role: role.trim(),
      max_hours: maxHours,
      consent_given: true,
    });
    navigate('/worker/availability');
  };

  return (
    <>
      <AppHeader title="Your details" role={user?.role} />
      <h1 className="page-title">Tell us about you</h1>
      <p className="page-subtitle">
        We only collect what&apos;s needed for shift management — nothing more.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Taylor"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="mobile">Mobile</label>
          <input
            id="mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="0412 345 678"
            className={errors.mobile ? 'error' : ''}
          />
          {errors.mobile && <p className="error-text">{errors.mobile}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="role">Your role</label>
          <input
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Barista, Floor, Kitchen…"
            className={errors.role ? 'error' : ''}
          />
          {errors.role && <p className="error-text">{errors.role}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="maxHours">Max hours per week</label>
          <input
            id="maxHours"
            type="number"
            min={1}
            max={60}
            value={maxHours}
            onChange={(e) => setMaxHours(Number(e.target.value))}
          />
          <p className="form-hint">
            We don&apos;t collect payment details, address, or location data.
          </p>
        </div>

        <ConsentBox
          checked={consent}
          onChange={setConsent}
          error={errors.consent}
        />

        <Button type="submit" disabled={!consent}>
          Continue
        </Button>
      </form>
    </>
  );
}
