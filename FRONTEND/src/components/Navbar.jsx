import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import './Navbar.css';

function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBlogsOpen, setIsBlogsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchTerm('');
    }
  };

  return (
    <header className="main-header">
      <nav className="main-nav">
        <Link to="/" className="nav-logo-link">
          <img src="/lexisens.png" alt="Lexisens" className="nav-logo" />
        </Link>

        <ul className="nav-links">
          <li><Link to="/" className="nav-button">Home</Link></li>

          <li
            className="dropdown"
            onTouchStart={() => setIsBlogsOpen(!isBlogsOpen)}
            onMouseLeave={() => setIsBlogsOpen(false)}
          >
            <button
              className="nav-button dropdown-trigger"
              onClick={() => setIsBlogsOpen(!isBlogsOpen)}
            >
              Blogs <span className="dropdown-arrow">▼</span>
            </button>
            {isBlogsOpen && (
              <div className="dropdown-menu">
                <Link to="/blogs/tech" className="dropdown-item" onClick={() => setIsBlogsOpen(false)}>Tech Blogs</Link>
                <Link to="/blogs/business" className="dropdown-item" onClick={() => setIsBlogsOpen(false)}>Business</Link>
                <Link to="/blogs/lifestyle" className="dropdown-item" onClick={() => setIsBlogsOpen(false)}>Lifestyle</Link>
              </div>
            )}
          </li>

          <li><Link to="/contact" className="nav-button">Contact</Link></li>
          <li><Link to="/about" className="nav-button">About</Link></li>
        </ul>

        <div className="nav-right">
          <form onSubmit={handleSearchSubmit} className="search-form">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="search-input"
            />
            <button type="submit" className="search-button">Search</button>
          </form>

          <button onClick={toggleTheme} className="theme-toggle">
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>

          <div className="auth-buttons">
            
          </div>

          <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
          </button>
        </div>

        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="mobile-nav-button">Home</Link>
          <Link to="/blogs" className="mobile-nav-button">Blogs</Link>
          <Link to="/contact" className="mobile-nav-button">Contact</Link>
          <Link to="/about" className="mobile-nav-button">About</Link>
          <div className="mobile-auth">
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
