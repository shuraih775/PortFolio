import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="wordmark footer-wordmark" to="/">MS<span>.</span></Link>
        <span className="footer-tagline">Built with curiosity. Maintained with intent.</span>
        <a className="footer-back-top" href="#site-top">BACK TO TOP ↑</a>
        <span className="footer-year">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
