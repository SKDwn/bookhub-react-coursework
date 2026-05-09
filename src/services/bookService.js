const baseUrl = "http://localhost:3000/books";

export async function getAllBooks() {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const books = await response.json();
  return books;
}

export async function getBookById(bookId) {
  const response = await fetch(`${baseUrl}/${bookId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch book");
  }

  const book = await response.json();
  return book;
}

export async function createBook(bookData) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookData),
  });

  if (!response.ok) {
    throw new Error("Failed to create book");
  }

  const createdBook = await response.json();
  return createdBook;
}

export async function deleteBook(bookId) {
  const response = await fetch(`${baseUrl}/${bookId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete book");
  }

  return response.json();
}

export async function updateBook(bookId, bookData) {
  const response = await fetch(`${baseUrl}/${bookId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookData),
  });

  if (!response.ok) {
    throw new Error("Failed to update book");
  }

  const updatedBook = await response.json();
  return updatedBook;
}