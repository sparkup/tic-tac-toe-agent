import React from "react";
import { NavLink } from "react-router-dom";

export default function Header({ staticBase, portfolioUrl }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container app-container">
        <a
          className="d-flex align-items-center"
          href={portfolioUrl}
          aria-label="Open SparkUp portfolio"
          data-sparkup-portfolio
        >
          <img
            src={`${staticBase}/images/sparkup.svg`}
            alt="SparkUp"
            width="34"
            height="34"
            className="me-3"
            data-sparkup-logo
          />
        </a>

        <span className="navbar-brand navbar-title mx-auto mx-lg-0">
          Tic Tac Toe Agent
        </span>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-1">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/"
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/play-traditional"
              >
                Play Traditional
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/play-vanishing"
              >
                Play Vanishing
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/how-it-works"
              >
                How it works
              </NavLink>
            </li>
            <li className="nav-item">
              <a
                className="nav-link nav-link--icon"
                href="https://github.com/sparkup/tic-tac-toe-agent"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tic Tac Toe Agent GitHub"
              >
                <img
                  src={`${staticBase}/icons/github.svg`}
                  alt="GitHub"
                  className="nav-icon"
                  width="34"
                  height="34"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
