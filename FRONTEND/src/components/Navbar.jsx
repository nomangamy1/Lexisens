import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import './Navbar.css';

function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/blogs?q=${encodeURIComponent(searchTerm)}`);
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
          <li><NavLink to="/" end className={({ isActive }) => `nav-button${isActive ? ' active' : ''}`}>Home</NavLink></li>
          <li><NavLink to="/blogs" className={({ isActive }) => `nav-button${isActive ? ' active' : ''}`}>Blogs</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => `nav-button${isActive ? ' active' : ''}`}>Contact</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => `nav-button${isActive ? ' active' : ''}`}>About</NavLink></li>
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
          <NavLink to="/" end className={({ isActive }) => `mobile-nav-button${isActive ? ' active' : ''}`} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
          <NavLink to="/blogs" className={({ isActive }) => `mobile-nav-button${isActive ? ' active' : ''}`} onClick={() => setIsMenuOpen(false)}>Blogs</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `mobile-nav-button${isActive ? ' active' : ''}`} onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
          <NavLink to="/about" className={({ isActive }) => `mobile-nav-button${isActive ? ' active' : ''}`} onClick={() => setIsMenuOpen(false)}>About</NavLink>
          <div className="mobile-auth">
            <button type="button" className="mobile-theme-toggle" onClick={toggleTheme}>
              {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
