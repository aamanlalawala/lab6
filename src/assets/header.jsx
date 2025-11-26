import React from "react";
import { Link } from "react-router-dom";

function Header({ theme, onToggleTheme }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom px-4">
      <Link className="navbar-brand text-white fw-bold" to="/">
        Aaman Portfolio Website
      </Link>

      <div className="ms-auto">
        <Link className="nav-link d-inline mx-3" to="/">Home</Link>
        <Link className="nav-link d-inline mx-3" to="/about">About</Link>
        <Link className="nav-link d-inline mx-3" to="/projects">Projects</Link>
        <button
          className="btn btn-sm btn-outline-light ms-3"
          onClick={onToggleTheme}
        >
          {theme === "dark" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Header;