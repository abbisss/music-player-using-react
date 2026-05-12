import { Link, useLocation } from "react-router"

export const Navbar = () => {
    const location = useLocation() //returns the location of the user
    return <nav className="navbar">
        <div className="navbar-brand">
            <Link className="brand-link" to="/">🏴Music Player</Link>
        </div>

        <div className="navbar-links">
            <Link to="/" className={`nav-link ${location.pathname === "/" ? "active": ""}`}>All Nadbeyet</Link>
            <Link to="/playlists" className={`nav-link ${location.pathname === "/playlists" ? "active": ""}`}>Playlists</Link>
        </div>
    </nav>
}