import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__logo">
        <Link to="/">BookHub</Link>
      </div>

      <nav className="navbar__links">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}

export default Navbar;