import React from 'react';
import { NavLink } from 'react-router-dom';
import { Users, Filter } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar animate-fade-in">
      <h1>AI Recruiter</h1>
      <div className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? 'active' : ''}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Users size={18} />
          Candidates
        </NavLink>
        <NavLink 
          to="/shortlist" 
          className={({ isActive }) => isActive ? 'active' : ''}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Filter size={18} />
          Shortlist
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
