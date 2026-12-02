// Name: Your Name | RegNo: Your-Reg-No
import { memo } from 'react';
import { Link } from 'react-router-dom';

function SessionCard({ session, onToggleDone, onDelete }) {
  return (
    <div className={`session-card ${session.done ? 'completed' : ''}`}>
      <div className="card-header">
        <h3>
          <Link to={`/session/${session.id}`}>{session.topic}</Link>
        </h3>
        <span className={`prio ${session.priority}`}>{session.priority}</span>
      </div>
      <p className="muted">
        <strong>{session.subject}</strong> • {session.minutes} mins
      </p>
      <div className="card-actions">
        <button
          className={`btn ${session.done ? 'ghost' : ''}`}
          onClick={() => onToggleDone(session.id, session.done)}
        >
          {session.done ? 'Mark Undone' : 'Mark Done'}
        </button>
        <Link to={`/session/${session.id}`} className="btn" style={{ textDecoration: 'none' }}>
          Edit
        </Link>
        <button className="btn danger" onClick={() => onDelete(session.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default memo(SessionCard);