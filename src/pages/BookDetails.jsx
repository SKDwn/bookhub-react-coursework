import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getBookById } from "../services/bookService";

function BookDetails() {
  const { bookId } = useParams();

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

          <Link className="btn" to="/books">
            Back to Books
          </Link>
        </div>
      </section>
    </main>
  );
}

export default BookDetails;