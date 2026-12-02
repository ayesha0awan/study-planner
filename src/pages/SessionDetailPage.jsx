// Name: Your Name | RegNo: Your-Reg-No
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSessions } from '../context/SessionsContext.jsx';
import Status from '../components/Status.jsx';
import SessionForm from '../components/SessionForm.jsx';

export default function SessionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { sessions, loading, error, reload, updateSession, removeSession } = useSessions();

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  const session = sessions.find((s) => s.id === Number(id));
  if (!session) {
    return (
      <div>
        <p>Study session not found.</p>
        <Link to="/">Back to Sessions</Link>
      </div>
    );
  }

  async function handleSubmit(data) {
    await updateSession(session.id, data);
    navigate('/');
  }

  async function handleDelete() {
    await removeSession(session.id);
    navigate('/');
  }

  return (
    <div>
      <h1>Edit Session #{session.id}</h1>
      <SessionForm initial={session} onSubmit={handleSubmit} submitLabel="Save Changes" />
      <p style={{ marginTop: '16px' }}>
        <button className="btn danger" onClick={handleDelete}>Delete Session</button>
      </p>
    </div>
  );
}