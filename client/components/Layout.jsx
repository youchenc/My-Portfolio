import React from 'react';
import { Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/"> <img src="/MyProjects/Logo.png" alt="Logo" className="logo" /> </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>|<Link to="/about">About</Link>|<Link to="/education">Education</Link>|<Link to="/skills">Skills</Link>|<Link to="/projects">Projects</Link>|<Link to="/services">Services</Link>|<Link to="/contact">Contact</Link>
        </div>
      </nav>
    </div>
  );
}
