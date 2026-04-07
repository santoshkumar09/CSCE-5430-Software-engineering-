import { Link, Outlet } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'],
  ['/jobs', 'Jobs'],
  ['/pipeline', 'Pipeline'],
  ['/assistant', 'AI Assistant'],
  ['/review', 'Email Review'],
  ['/settings', 'Settings']
];

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Job Tracker</h1>
        <nav>
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </nav>
      </aside>
      <main className="content"><Outlet /></main>
    </div>
  );
}
