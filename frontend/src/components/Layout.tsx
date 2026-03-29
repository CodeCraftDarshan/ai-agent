import { Outlet } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="disclaimer-banner">
          <AlertTriangle size={16} />
          <span>
            This system is a decision-support tool. Final escalation decisions must be made by authorized personnel.
          </span>
        </div>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
