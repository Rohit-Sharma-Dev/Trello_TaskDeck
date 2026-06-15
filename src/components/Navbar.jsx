import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ activeBoard, onGoHome }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar glass">
      <div className="navbar-left">
        {/* Logo */}
        <button className="navbar-logo" onClick={onGoHome} title="Go to boards">
          <span className="navbar-logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="9" height="14" rx="2" fill="url(#g1)"/>
              <rect x="13" y="2" width="9" height="9" rx="2" fill="url(#g2)"/>
              <rect x="13" y="13" width="9" height="9" rx="2" fill="url(#g3)"/>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#4f8ef7"/>
                  <stop offset="1" stopColor="#a78bfa"/>
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#a78bfa"/>
                  <stop offset="1" stopColor="#ec4899"/>
                </linearGradient>
                <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#22d3ee"/>
                  <stop offset="1" stopColor="#34d399"/>
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="navbar-logo-text">TaskDeck</span>
        </button>

        {/* Breadcrumb */}
        {activeBoard && (
          <div className="navbar-breadcrumb">
            <span className="navbar-breadcrumb-sep">/</span>
            <span className="navbar-breadcrumb-board">{activeBoard.title}</span>
          </div>
        )}
      </div>

      <div className="navbar-right">
        <div className="navbar-avatar" title="Your workspace">
          <span>R</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
