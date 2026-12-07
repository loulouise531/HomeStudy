
import { Link, NavLink } from 'react-router-dom'

function Navbar({ user, handleLogout }) {
  const isAuthenticated = Boolean(user)

  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link'

  return (
    <header className="app-navbar">
      <Link
        to={isAuthenticated ? '/dashboard' : '/'}
        className="navbar-logo"
      >
        HomeStudy
      </Link>

      <nav className="navbar-links">
        {isAuthenticated ? (
          <>
            <NavLink to="/dashboard" className={getLinkClass}>
              Dashboard
            </NavLink>

            <NavLink to="/assignments" className={getLinkClass}>
              My Assignments
            </NavLink>

            <NavLink to="/profile" className={getLinkClass}>
              My Profile
            </NavLink>

            <span className="navbar-user">{user.name}</span>

            <button
              type="button"
              className="navbar-logout"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/" end className={getLinkClass}>
              Home
            </NavLink>

            <Link to="/login" className="nav-link">
              Sign In
            </Link>

            <Link to="/register" className="navbar-signup">
              Sign Up
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Navbar
