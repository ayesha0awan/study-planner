// Name: Your Name | RegNo: Your-Reg-No
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SessionsPage from './pages/SessionsPage.jsx';
import NewSessionPage from './pages/NewSessionPage.jsx';
import SessionDetailPage from './pages/SessionDetailPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import SprintBoardPage from './pages/SprintBoardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="wrap">
        <Routes>
          <Route path="/" element={<SessionsPage />} />
          <Route path="/new" element={<NewSessionPage />} />
          <Route path="/session/:id" element={<SessionDetailPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/board" element={<SprintBoardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
  );
}