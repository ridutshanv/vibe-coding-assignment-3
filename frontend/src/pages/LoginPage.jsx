import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [role, setRole] = useState('manager');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(email, password, role);
      navigate(role === 'manager' ? '/manager/setup' : '/worker/details');
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AppHeader title="ShiftSync" />
      <h1 className="page-title">Welcome back</h1>
      <p className="page-subtitle">
        Sign in to manage shifts or view your roster.
      </p>

      <div className="role-toggle">
        <button
          type="button"
          className={`role-toggle__btn${role === 'manager' ? ' role-toggle__btn--active' : ''}`}
          onClick={() => setRole('manager')}
        >
          Manager
        </button>
        <button
          type="button"
          className={`role-toggle__btn${role === 'worker' ? ' role-toggle__btn--active' : ''}`}
          onClick={() => setRole('worker')}
        >
          Worker
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>
        {errors.form && <p className="error-text">{errors.form}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Continue'}
        </Button>
      </form>
    </>
  );
}
