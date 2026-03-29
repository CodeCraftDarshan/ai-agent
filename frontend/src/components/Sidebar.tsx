import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareWarning,
  Boxes,
  Package,
  BrainCircuit,
  ShieldAlert,
  FlaskConical,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/complaints', icon: MessageSquareWarning, label: 'Complaints' },
  { to: '/clusters', icon: Boxes, label: 'Clusters' },
  { to: '/batches', icon: Package, label: 'Batch Linkage' },
  { to: '/reasoning', icon: BrainCircuit, label: 'AI Reasoning' },
  { to: '/escalation', icon: ShieldAlert, label: 'Escalation' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <FlaskConical size={24} />
        </div>
        <div>
          <h1 className="sidebar-title">QualityAI</h1>
          <p className="sidebar-subtitle">RCA Dashboard</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-version">v1.0 — Demo</div>
      </div>
    </aside>
  );
}
