import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, Store, X } from 'lucide-react';
import { SHOP_INFO } from '../data/sampleQueue';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/generate', label: 'Generate Token' },
  { to: '/my-token', label: 'My Token' },
  { to: '/queue', label: 'Queue Status' },
  { to: '/admin', label: 'Admin' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClassName = ({ isActive }) =>
    isActive ? 'navbar-link active' : 'navbar-link';

  return (
    <header className="navbar">
      <div className="navbar-top">
        <NavLink
          to="/"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          <Store size={18} />
          <span>{SHOP_INFO.name}</span>
        </NavLink>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={linkClassName}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
