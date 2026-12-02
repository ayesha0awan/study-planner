// Name: Your Name | RegNo: Your-Reg-No
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p><Link to="/">Return to Study Planner</Link></p>
    </div>
  );
}