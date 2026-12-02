// Name: Your Name | RegNo: Your-Reg-No
import { useMemo } from 'react';
import { useSessions } from '../context/SessionsContext.jsx';
import Status from '../components/Status.jsx';

export default function StatsPage() {
  const { sessions, loading, error, reload } = useSessions();

  const stats = useMemo(() => {
    const totalSessions = sessions.length;
    const completedSessions = sessions.filter((s) => s.done).length;
    const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0);
    const doneMinutes = sessions.filter((s) => s.done).reduce((sum, s) => sum + s.minutes, 0);
    const remainingMinutes = totalMinutes - doneMinutes;

    return { totalSessions, completedSessions, totalMinutes, doneMinutes, remainingMinutes };
  }, [sessions]);

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  return (
    <div>
      <h1>Study Statistics</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <p className="muted">Total Sessions</p>
          <h2 className="stat-num">{stats.totalSessions}</h2>
        </div>
        <div className="stat-card">
          <p className="muted">Completed Sessions</p>
          <h2 className="stat-num">{stats.completedSessions}</h2>
        </div>
        <div className="stat-card">
          <p className="muted">Total Study Time</p>
          <h2 className="stat-num">{stats.totalMinutes} minutes</h2>
        </div>
        <div className="stat-card">
          <p className="muted">Completed Study Time</p>
          <h2 className="stat-num">{stats.doneMinutes} minutes</h2>
        </div>
        <div className="stat-card">
          <p className="muted">Remaining Study Time</p>
          <h2 className="stat-num">{stats.remainingMinutes} minutes</h2>
        </div>
      </div>
    </div>
  );
}