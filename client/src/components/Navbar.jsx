import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <div className="custom-logo">AS</div>
        <span className="brand-name">Amandeep Singh</span>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Me</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact Me</Link></li>
        {user ? (
          <>
            <li><span>({user.role})</span></li>
            <li><button type="button" onClick={handleLogout}>Sign Out</button></li>
          </>
        ) : (
          <li><Link to="/auth">Sign In / Sign Up</Link></li>
        )}
      </ul>
    </nav>
  );
}