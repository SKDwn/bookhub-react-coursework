import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAllBooks } from "../services/bookService";

function Books() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllBooks()
      .then((result) => {
        setBooks(result);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredBooks = books.filter((book) => {
    const searchValue = searchTerm.toLowerCase();

    return (
      book.title.toLowerCase().includes(searchValue) ||
      book.author.toLowerCase().includes(searchValue) ||
      book.genre.toLowerCase().includes(searchValue)
    );
  });

  if (isLoading) {
    return (
      <main className="page">
        <h1>Books</h1>
        <p>Loading books...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <h1>Books</h1>
        <p className="error">{error}</p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>Books</h1>
          <p>Browse books loaded from our REST API.</p>
        </div>

        <Link className="btn" to="/books/add">
          Add Book
        </Link>
      </div>

      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by title, author or genre..."
        />
      </div>

      {filteredBooks.length > 0 ? (
        <section className="books-grid">
          {filteredBooks.map((book) => (
            <article className="book-card" key={book.id}>
              <img src={book.imageUrl} alt={book.title} />

              <div className="book-card__content">
                <h2>{book.title}</h2>
                <p>
                  <strong>Author:</strong> {book.author}
                </p>
                <p>
                  <strong>Genre:</strong> {book.genre}
                </p>
                <p>
                  <strong>Year:</strong> {book.year}
                </p>

                <Link className="btn btn--secondary" to={`/books/${book.id}`}>
                  Details
                </Link>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <p className="empty-message">No books found.</p>
      )}
    </main>
  );
}

export default Books;