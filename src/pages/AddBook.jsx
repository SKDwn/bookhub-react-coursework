import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createBook } from "../services/bookService";
import { useAuth } from "../context/AuthContext";

function AddBook() {
  const navigate = useNavigate();
  const { authUser } = useAuth();

  const [formValues, setFormValues] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    imageUrl: "",
    description: "",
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
      !formValues.title ||
      !formValues.author ||
      !formValues.genre ||
      !formValues.year ||
      !formValues.imageUrl ||
      !formValues.description
    ) {
      setError("All fields are required.");
      return;
    }

    if (Number(formValues.year) < 1000) {
      setError("Please enter a valid year.");
      return;
    }

    try {
      await createBook({
        ...formValues,
        year: Number(formValues.year),
        ownerId: authUser.id,
      });

      navigate("/books");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <section className="auth-card">
        <h1>Add Book</h1>
        <p>Add a new book to the BookHub collection.</p>

        {error && <p className="error">{error}</p>}

        <form className="form" onSubmit={submitHandler}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formValues.title}
              onChange={changeHandler}
              placeholder="Book title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author</label>
            <input
              id="author"
              type="text"
              name="author"
              value={formValues.author}
              onChange={changeHandler}
              placeholder="Book author"
            />
          </div>

          <div className="form-group">
            <label htmlFor="genre">Genre</label>
            <input
              id="genre"
              type="text"
              name="genre"
              value={formValues.genre}
              onChange={changeHandler}
              placeholder="Book genre"
            />
          </div>

          <div className="form-group">
            <label htmlFor="year">Year</label>
            <input
              id="year"
              type="number"
              name="year"
              value={formValues.year}
              onChange={changeHandler}
              placeholder="Publishing year"
            />
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL</label>
            <input
              id="imageUrl"
              type="url"
              name="imageUrl"
              value={formValues.imageUrl}
              onChange={changeHandler}
              placeholder="Book cover image URL"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formValues.description}
              onChange={changeHandler}
              placeholder="Short description"
            />
          </div>

          <button className="btn form-btn" type="submit">
            Add Book
          </button>
        </form>
      </section>
    </main>
  );
}

export default AddBook;