import { useEffect, useState } from 'react';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isMenuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label="GAAMI DESIGN home">
          <span>GAAMI</span>
          <small>DESIGN</small>
        </NavLink>

        <div className={`nav-panel ${isMenuOpen ? 'is-open' : ''}`}>
          <div className="nav-links">
            {navigation.map(({ label, to }) => (
              <NavLink key={to} className="nav-link" to={to} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </div>
          <NavLink className="nav-cta" to="/contact">Start a project</NavLink>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <HiX aria-hidden="true" /> : <HiOutlineMenuAlt3 aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
