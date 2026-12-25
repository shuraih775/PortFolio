import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const links = [
  ['/projects', 'Projects'],
  ['/notes', 'Notes'],
  ['/blog', 'Blog'],
  ['/library', 'Library'],
  ['/about', 'About'],
  ['/career', 'Career'],
];

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return <header className="site-header" id="site-top">
    <div className="header-inner">
      <NavLink to="/" className="wordmark" aria-label="Home">MS<span>.</span></NavLink>
      <button className="mobile-menu-button" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        {open ? 'CLOSE −' : 'MENU +'}
      </button>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{label}</NavLink>)}
        <a className="nav-contact" href="mailto:shuraih15@gmail.com">Contact ↗</a>
      </nav>
      <button className="theme-button" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span><small>{theme === 'dark' ? 'LIGHT' : 'DARK'}</small>
      </button>
    </div>
  </header>;
}
