import { NavLink } from "react-router-dom";
import { Home, Calendar, MapPin, Info } from "lucide-react";

export default function MobileNav() {
  return (
    <nav className="bottom-nav">
      <NavLink
        to="/"
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        end
      >
        <Home size={20} />
        <span>Home</span>
      </NavLink>
      <NavLink
        to="/events"
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <Calendar size={20} />
        <span>Events</span>
      </NavLink>
      <NavLink
        to="/map"
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <MapPin size={20} />
        <span>Map</span>
      </NavLink>
      <NavLink
        to="/help"
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <Info size={20} />
        <span>Help</span>
      </NavLink>
    </nav>
  );
}
