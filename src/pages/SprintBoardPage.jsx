// Name: Your Name | RegNo: Your-Reg-No
import { useState, useMemo } from 'react';

const INITIAL_TASKS = [
  { id: 1, title: 'Create React components', description: 'Build reusable components for the application.', points: 3, status: 'todo', assignee: 'Ali' },
  { id: 2, title: 'Design Study Planner UI', description: 'Add CSS styles and responsive layout.', points: 5, status: 'doing', assignee: 'Sara' },
  { id: 3, title: 'Setup Fake REST API', description: 'Implement localStorage CRUD with 300ms delay.', points: 8, status: 'done', assignee: 'Usman' },
];

export default function SprintBoardPage() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('studyspace-board-tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', points: 3, status: 'todo', assignee: '' });

  function saveTasks(updated) {
    setTasks(updated);
    localStorage.setItem('studyspace-board-tasks', JSON.stringify(updated));
  }

  function handleAddTask(e) {
    e.preventDefault();
    if (newTask.title.trim().length < 3) return;
    const created = {
      ...newTask,
      id: Date.now(),
      points: Number(newTask.points) || 1,
    };
    saveTasks([...tasks, created]);
    setNewTask({ title: '', description: '', points: 3, status: 'todo', assignee: '' });
    setShowForm(false);
  }

  function handleStatusChange(id, newStatus) {
    saveTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  }

  function handleDelete(id) {
    saveTasks(tasks.filter((t) => t.id !== id));
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => t.title.toLowerCase().includes(q));
  }, [tasks, search]);

  const columns = [
    { key: 'todo', label: 'To Do' },
    { key: 'doing', label: 'Doing' },
    { key: 'done', label: 'Done' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <span style={{ fontSize: '11px', fontWeight: '700', color: '#2563eb', letterSpacing: '1px' }}>AGILE WORKSPACE</span>
          <h1 style={{ margin: '4px 0' }}>Sprint Board</h1>
          <p className="muted" style={{ margin: 0 }}>Plan tasks, track progress and work together.</p>
        </div>
        <button className="btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Close Form' : '+ Add Task'}
        </button>
      </div>

      {showForm && (
        <form className="box" onSubmit={handleAddTask} style={{ marginBottom: '20px' }}>
          <h3 style={{ marginTop: 0 }}>New Sprint Task</h3>
          <label>Title</label>
          <input type="text" required value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} placeholder="Task title (min 3 chars)" />
          <label>Description</label>
          <input type="text" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} placeholder="Short description" />
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1 }}>
              <label>Points (1-13)</label>
              <input type="number" min="1" max="13" value={newTask.points} onChange={(e) => setNewTask({ ...newTask, points: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Assignee</label>
              <input type="text" value={newTask.assignee} onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })} placeholder="e.g. Ali" />
            </div>
          </div>
          <button className="btn" type="submit" style={{ marginTop: '14px' }}>Save Task</button>
        </form>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: '300px' }}
        />
        <span className="muted">{filtered.length} tasks found</span>
      </div>

      {filtered.length === 0 ? (
        <p className="muted">No tasks match</p>
      ) : (
        <div className="board-grid">
          {columns.map((col) => {
            const colTasks = filtered.filter((t) => t.status === col.key);
            return (
              <div key={col.key} className="board-col">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0 }}>{col.label}</h3>
                  <span className="badge">{colTasks.length}</span>
                </div>
                {colTasks.length === 0 && <p className="muted">No tasks here yet.</p>}
                {colTasks.map((t) => (
                  <div key={t.id} className="session-card" style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span className={`prio ${t.status === 'done' ? 'low' : t.status === 'doing' ? 'medium' : 'high'}`}>{col.label}</span>
                      <span className="muted">{t.points} points</span>
                    </div>
                    <h4 style={{ margin: '4px 0' }}>{t.title}</h4>
                    <p className="muted" style={{ margin: '4px 0 8px' }}>{t.description}</p>
                    {t.assignee && <p className="muted" style={{ fontSize: '12px', marginBottom: '10px' }}><strong>Assignee:</strong> {t.assignee}</p>}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <button className="btn danger" onClick={() => handleDelete(t.id)}>Delete</button>
                      <select
                        value={t.status}
                        onChange={(e) => handleStatusChange(t.id, e.target.value)}
                        style={{ width: 'auto', padding: '5px 8px', marginTop: 0 }}
                      >
                        <option value="todo">To Do</option>
                        <option value="doing">Doing</option>
                        <option value="done">Done</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}