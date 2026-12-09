import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  useLocation(); // re-renders the navbar on every page change
  const loggedIn = !!localStorage.getItem("access");
  const username = localStorage.getItem("username");

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">MyBlog</Link>
      <div className="nav-links">
        {loggedIn ? (
          <>
            <span className="nav-user">Hi, {username}</span>
            <Link to="/articles/new" className="btn btn-primary">Write</Link>
            <button onClick={logout} className="btn btn-outline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;