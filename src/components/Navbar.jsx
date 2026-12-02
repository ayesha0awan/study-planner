// Name: Your Name | RegNo: Your-Reg-No
import { NavLink } from 'react-router-dom';
import { useSessions } from '../context/SessionsContext.jsx';

const linkClass = ({ isActive }) => (isActive ? 'active' : '');

export default function Navbar() {
  const { sessions } = useSessions();

  return (
    <nav className="nav">
      <span className="brand">Study<span style={{ color: '#38bdf8' }}>Space</span></span>
      <NavLink to="/" end className={linkClass}>
        Study Planner <span className="badge">{sessions.length}</span>
      </NavLink>
      <NavLink to="/new" className={linkClass}>Add Session</NavLink>
      <NavLink to="/stats" className={linkClass}>Statistics</NavLink>
      <NavLink to="/board" className={linkClass}>Sprint Board</NavLink>
    </nav>
  );
}