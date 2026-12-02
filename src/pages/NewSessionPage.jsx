// Name: Your Name | RegNo: Your-Reg-No
import { useNavigate } from 'react-router-dom';
import { useSessions } from '../context/SessionsContext.jsx';
import SessionForm from '../components/SessionForm.jsx';

const emptySession = {
  subject: 'Web Engineering',
  topic: '',
  minutes: 45,
  priority: 'medium',
  done: false,
};

export default function NewSessionPage() {
  const { addSession } = useSessions();
  const navigate = useNavigate();

  async function handleSubmit(data) {
    await addSession(data);
    navigate('/');
  }

  return (
    <div>
      <h1>Add Study Session</h1>
      <SessionForm initial={emptySession} onSubmit={handleSubmit} submitLabel="Create Session" />
    </div>
  );
}