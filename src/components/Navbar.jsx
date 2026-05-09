import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { authUser, isAuthenticated, logoutUser } = useAuth();

  function logoutHandler() {
    logoutUser();
    navigate("/");
  }

  return (
    <header className="navbar">
      <div className="navbar__logo">
        <Link to="/">BookHub</Link>
      </div>

      <nav className="navbar__links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/books">Books</Link>

        {isAuthenticated ? (
          <>
            <Link to="/books/add">Add Book</Link>
            <span className="navbar__user">Hello, {authUser.username}</span>
            <button className="navbar__button" onClick={logoutHandler}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;