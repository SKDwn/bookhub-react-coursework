import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page">
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="btn" to="/">
        Go back home
      </Link>
    </main>
  );
}

export default NotFound;