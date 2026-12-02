import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          Gatherly
        </Link>
        <nav className="navbar__links" aria-label="Main">
          <NavLink to="/" end>
            Events
          </NavLink>
          <NavLink to="/my-bookings">My Bookings</NavLink>
        </nav>
        <span className="navbar__avatar" aria-label="Your account">
          A
        </span>
      </div>
    </header>
  );
}
