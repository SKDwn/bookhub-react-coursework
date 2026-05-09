import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { deleteBook, getBookById } from "../services/bookService";
import { useAuth } from "../context/AuthContext";

function BookDetails() {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { authUser, isAuthenticated } = useAuth();

  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBookById(bookId)
      .then((result) => {
        setBook(result);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [bookId]);

  async function deleteHandler() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteBook(book.id);
      navigate("/books");
    } catch (err) {
      setError(err.message);
    }
  }

  const isOwner = isAuthenticated && authUser?.id === book?.ownerId;

  if (isLoading) {
    return (
      <main className="page">
        <h1>Book Details</h1>
        <p>Loading book details...</p>
      </main>
    );
  }

  if (error || !book) {
    return (
      <main className="page">
        <h1>Book Details</h1>
        <p className="error">Book was not found.</p>
        <Link className="btn" to="/books">
          Back to Books
        </Link>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="details">
        <img className="details__image" src={book.imageUrl} alt={book.title} />

        <div className="details__content">
          <h1>{book.title}</h1>

          <p>
            <strong>Author:</strong> {book.author}
          </p>

          <p>
            <strong>Genre:</strong> {book.genre}
          </p>

          <p>
            <strong>Year:</strong> {book.year}
          </p>

          <p>
            <strong>Description:</strong>
          </p>

          <p className="details__description">{book.description}</p>

          <div className="details__actions">
            <Link className="btn" to="/books">
              Back to Books
            </Link>

            {isOwner && (
              <>
                <Link className="btn btn--secondary" to={`/books/${book.id}/edit`}>
                  Edit
                </Link>

                <button className="btn btn--danger" onClick={deleteHandler}>
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default BookDetails;