import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function BusinessSetupPage() {
  const { user, business, loadBusinesses, saveBusiness } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [type, setType] = useState('Cafe');
  const [timezone, setTimezone] = useState('Australia/Sydney');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadBusinesses().then((list) => {
      if (list[0]) {
        setName(list[0].name);
        setType(list[0].type || 'Cafe');
        setTimezone(list[0].timezone || 'Australia/Sydney');
      }
    });
  }, [loadBusinesses]);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Business name is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    if (!business) {
      await saveBusiness({ name: name.trim(), type, timezone });
    }
    navigate('/manager/create-shift');
  };

  return (
    <>
      <AppHeader title="Business setup" role={user?.role} />
      <h1 className="page-title">Set up your business</h1>
      <p className="page-subtitle">
        Tell us about your team so we can build the right roster.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Business name</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="The Corner Cafe"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="type">Business type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Cafe">Cafe</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Retail">Retail</option>
            <option value="Aged Care">Aged Care</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="timezone">Timezone</label>
          <select
            id="timezone"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          >
            <option value="Australia/Sydney">Australia/Sydney (AEST)</option>
            <option value="Australia/Melbourne">Australia/Melbourne (AEST)</option>
            <option value="Australia/Brisbane">Australia/Brisbane (AEST)</option>
            <option value="Australia/Perth">Australia/Perth (AWST)</option>
          </select>
        </div>
        <Button type="submit">Continue</Button>
      </form>
    </>
  );
}
