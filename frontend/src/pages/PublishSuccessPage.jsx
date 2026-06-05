import { useNavigate, useLocation } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function PublishSuccessPage() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const published = location.state?.published ?? 0;

  return (
    <>
      <AppHeader title="Done" role={user?.role} />
      <div className="success-screen">
        <div className="success-screen__icon">✓</div>
        <h1 className="success-screen__title">Roster published!</h1>
        <p className="success-screen__message">
          {published > 0
            ? `${published} shift${published > 1 ? 's' : ''} ${published > 1 ? 'are' : 'is'} now visible to your team. Workers can view their shifts and request swaps.`
            : 'Your roster is up to date. Workers can view their shifts and request swaps.'}
        </p>
        <Button onClick={() => navigate('/manager/roster')}>Back to roster</Button>
        <div style={{ marginTop: 12 }}>
          <Button variant="ghost" onClick={() => { logout(); navigate('/'); }}>
            Sign out
          </Button>
        </div>
      </div>
    </>
  );
}
