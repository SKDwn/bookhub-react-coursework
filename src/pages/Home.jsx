import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__badge">React JS Course Project</span>

          <h1>Build your personal digital book collection</h1>

          <p>
            BookHub is a React application for discovering, adding, editing and
            managing books with authentication and REST API data.
          </p>

          <div className="hero__actions">
            <Link className="btn" to="/books">
              Browse Books
            </Link>

            {isAuthenticated ? (
              <Link className="btn btn--secondary" to="/books/add">
                Add New Book
              </Link>
            ) : (
              <Link className="btn btn--secondary" to="/register">
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <article className="feature-card">
          <h2>REST API</h2>
          <p>
            Books and users are managed through json-server with GET, POST, PUT
            and DELETE requests.
          </p>
        </article>

        <article className="feature-card">
          <h2>Authentication</h2>
          <p>
            Users can register, login, logout and access protected pages through
            React Context.
          </p>
        </article>

        <article className="feature-card">
          <h2>Routing</h2>
          <p>
            The application uses React Router for navigation, details pages and
            protected routes.
          </p>
        </article>
      </section>
    </main>
  );
}

export default Home;