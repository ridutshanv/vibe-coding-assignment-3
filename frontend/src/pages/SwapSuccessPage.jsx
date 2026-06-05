import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function SwapSuccessPage() {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  return (
    <>
      <AppHeader title="Request sent" role={user?.role} />
      <div className="success-screen">
        <div className="success-screen__icon">⏳</div>
        <h1 className="success-screen__title">Swap request pending</h1>
        <p className="success-screen__message">
          Your manager has been notified. You&apos;ll hear back once they review your
          request. Your shift status is now marked as swap pending.
        </p>
        <Button onClick={() => navigate('/worker/roster')}>Back to my shifts</Button>
        <div style={{ marginTop: 12 }}>
          <Button variant="ghost" onClick={() => { logout(); navigate('/'); }}>
            Sign out
          </Button>
        </div>
      </div>
    </>
  );
}
