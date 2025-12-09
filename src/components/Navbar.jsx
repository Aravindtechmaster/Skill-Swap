import React from "react";
import { NavLink, Link } from "react-router-dom";
import { FiHome, FiInfo, FiSearch, FiShare2, FiMail, FiUser } from "react-icons/fi";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand">
          <FiShare2 style={{ verticalAlign: "middle", marginRight: 8 }} /> SkillSwap
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end><FiHome style={{ verticalAlign: "middle", marginRight: 6 }} /> Home</NavLink>
          <NavLink to="/about"><FiInfo style={{ verticalAlign: "middle", marginRight: 6 }} /> About</NavLink>
          <NavLink to="/skill-seeker"><FiSearch style={{ verticalAlign: "middle", marginRight: 6 }} /> Skill Seeker</NavLink>
          <NavLink to="/skill-sharer"><FiShare2 style={{ verticalAlign: "middle", marginRight: 6 }} /> Skill Sharer</NavLink>
          <NavLink to="/contact"><FiMail style={{ verticalAlign: "middle", marginRight: 6 }} /> Contact</NavLink>
          <NavLink to="/profile"><FiUser style={{ verticalAlign: "middle", marginRight: 6 }} /> Profile</NavLink>
        </nav>
      </div>
    </header>
  );
}
