// Name: Your Name | RegNo: Your-Reg-No
import { useState, useMemo, useCallback } from 'react';
import { useSessions } from '../context/SessionsContext.jsx';
import Status from '../components/Status.jsx';
import SessionCard from '../components/SessionCard.jsx';

export default function SessionsPage() {
  const { sessions, loading, error, actionError, reload, toggleDone, removeSession } = useSessions();
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [search, setSearch] = useState('');

  const handleToggle = useCallback((id, done) => toggleDone(id, done), [toggleDone]);
  const handleDelete = useCallback((id) => removeSession(id), [removeSession]);

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchesPriority = priorityFilter === 'all' || s.priority === priorityFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch = !q || s.topic.toLowerCase().includes(q) || s.subject.toLowerCase().includes(q);
      return matchesPriority && matchesSearch;
    });
  }, [sessions, priorityFilter, search]);

  return (
    <div>
      <h1>Study Sessions</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search subject or topic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
      </div>

      <Status loading={loading} error={error} onRetry={reload} />
      {actionError && <div className="status error">{actionError}</div>}

      {!loading && !error && filteredSessions.length === 0 ? (
        <p className="muted">No study sessions match your filters.</p>
      ) : (
        <div className="grid">
          {filteredSessions.map((s) => (
            <SessionCard
              key={s.id}
              session={s}
              onToggleDone={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}