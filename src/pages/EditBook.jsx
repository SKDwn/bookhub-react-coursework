import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getBookById, updateBook } from "../services/bookService";
import { useAuth } from "../context/AuthContext";

function EditBook() {
  const { bookId } = useParams();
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getBookById(bookId)
      .then((book) => {
        if (book.ownerId !== authUser?.id) {
          navigate("/books");
          return;
        }

        setFormValues({
          title: book.title,
          author: book.author,
          genre: book.genre,
          year: book.year,
          imageUrl: book.imageUrl,
          description: book.description,
          ownerId: book.ownerId,
        });
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [bookId, authUser, navigate]);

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

    try {
      await updateBook(bookId, {
        ...formValues,
        year: Number(formValues.year),
        ownerId: authUser.id,
      });

      navigate(`/books/${bookId}`);
    } catch (err) {
      setError(err.message);
    }
  }

  if (isLoading) {
    return (
      <main className="page">
        <h1>Edit Book</h1>
        <p>Loading book data...</p>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="auth-card">
        <h1>Edit Book</h1>
        <p>Update the selected book information.</p>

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
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formValues.description}
              onChange={changeHandler}
            />
          </div>

          <button className="btn form-btn" type="submit">
            Save Changes
          </button>
        </form>
      </section>
    </main>
  );
}

export default EditBook;