import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function SiteLayout({ children, theme, onToggleTheme }) {
  return <div className="site-shell">
    <Header theme={theme} onToggleTheme={onToggleTheme} />
    <main id="main-content">{children}</main>
    <Footer />
  </div>;
}
