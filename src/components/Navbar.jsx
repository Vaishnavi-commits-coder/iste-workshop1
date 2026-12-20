import { NavLink } from 'react-router-dom';
import { Store } from 'lucide-react';
import { SHOP_INFO } from '../data/sampleQueue';

// Basic top navigation bar.
// TODO: Improve layout, active state styling, and mobile responsiveness.
export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Store size={18} />
        <span>{SHOP_INFO.name}</span>
      </div>
      <nav className="navbar-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/generate">Generate Token</NavLink>
        <NavLink to="/my-token">My Token</NavLink>
        <NavLink to="/queue">Queue Status</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
