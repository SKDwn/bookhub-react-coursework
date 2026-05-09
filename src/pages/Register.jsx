import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getUserByEmail, register } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    username: "",
    email: "",
    password: "",
    repeatPassword: "",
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

    if (
      !formValues.username ||
      !formValues.email ||
      !formValues.password ||
      !formValues.repeatPassword
    ) {
      setError("All fields are required.");
      return;
    }

    if (formValues.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formValues.password !== formValues.repeatPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const existingUser = await getUserByEmail(formValues.email);

      if (existingUser) {
        setError("User with this email already exists.");
        return;
      }

      await register({
        username: formValues.username,
        email: formValues.email,
        password: formValues.password,
      });

      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <section className="auth-card">
        <h1>Create Account</h1>
        <p>Register to add and manage your own books.</p>

        {error && <p className="error">{error}</p>}

        <form className="form" onSubmit={submitHandler}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              value={formValues.username}
              onChange={changeHandler}
              placeholder="Enter username"
            />
          </div>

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

          <div className="form-group">
            <label htmlFor="repeatPassword">Repeat Password</label>
            <input
              id="repeatPassword"
              type="password"
              name="repeatPassword"
              value={formValues.repeatPassword}
              onChange={changeHandler}
              placeholder="Repeat password"
            />
          </div>

          <button className="btn form-btn" type="submit">
            Register
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </section>
    </main>
  );
}

export default Register;