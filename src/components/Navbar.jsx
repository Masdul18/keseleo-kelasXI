import { Link, useLocation } from 'react-router-dom';
import { PERSONAL_INFO } from '../data';
import ThemeToggle from './ThemeToggle';

function Navbar() {
  const location = useLocation();
  
  // Helper function to check if link is active
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          {PERSONAL_INFO.nickname || 'Portfolio'}
        </Link>
        
        <div className="navbar-right">
          <div className="navbar-menu">
            <Link 
              to="/" 
              className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`navbar-link ${isActive('/about') ? 'active' : ''}`}
            >
              About
            </Link>
            <Link 
              to="/project" 
              className={`navbar-link ${isActive('/project') ? 'active' : ''}`}
            >
              Projects
            </Link>
            <Link 
              to="/contact" 
              className={`navbar-link ${isActive('/contact') ? 'active' : ''}`}
            >
              Contact
            </Link>
          </div>
          
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
