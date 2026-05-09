import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { login } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function changeHandler(event) {
    setFormValues({
      ...formValues,
      [event.target.name]: event.target.value,
    });
  }

  async function submitHandler(event) {
    event.preventDefault();

    setError("");

    if (!formValues.email || !formValues.password) {
      setError("All fields are required.");
      return;
    }

    try {
      const user = await login(formValues.email, formValues.password);

      loginUser(user);

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <section className="auth-card">
        <h1>Login</h1>
        <p>Login to access your BookHub account.</p>

        {error && <p className="error">{error}</p>}

        <form className="form" onSubmit={submitHandler}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formValues.email}
              onChange={changeHandler}
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formValues.password}
              onChange={changeHandler}
              placeholder="Enter password"
            />
          </div>

          <button className="btn form-btn" type="submit">
            Login
          </button>
        </form>

        <p className="auth-link">
          Do not have an account? <Link to="/register">Register here</Link>
        </p>
      </section>
    </main>
  );
}

export default Login;