import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice.js';

export default function Layout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  function handleLogout() {
    dispatch(logout());
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <h1>Smart Lead Pipeline</h1>
          <p>{user?.name || 'CRM'} · {user?.role}</p>
        </div>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/pipeline">Pipeline</NavLink>
          <NavLink to="/leads">Leads</NavLink>
          <NavLink to="/leads/new">Add Lead</NavLink>
        </nav>
        <button className="ghost-button" onClick={handleLogout}>Logout</button>
      </aside>
      <main className="main-panel">
        <Outlet />
      </main>
    </div>
  );
}
