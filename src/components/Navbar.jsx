import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="desktop-nav">
      <div className="nav-logo">ANVESHANA</div>
      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/events"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Events
        </NavLink>
        <NavLink
          to="/map"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Map
        </NavLink>
        <NavLink
          to="/help"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Help
        </NavLink>
      </div>
    </nav>
  );
}
