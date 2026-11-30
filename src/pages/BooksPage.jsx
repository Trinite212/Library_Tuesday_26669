import { useCallback, useEffect, useState } from 'react'
import FeedbackMessage from '../components/FeedbackMessage.jsx'
import { getApiErrorMessage } from '../services/apiClient.js'
import { fetchBooks } from '../services/booksService.js'

function BooksPage() {
  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  const loadBooks = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage('')
    try {
      setBooks(await fetchBooks())
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(error, error.message || 'Unable to load books.'),
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadBooks()
  }, [loadBooks])

  return (
    <section className="content-page">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">CATALOGUE</p>
          <h1>Books</h1>
          <p className="page-description">
            Browse the titles currently listed by your library.
          </p>
        </div>
        <button
          className="button button-secondary"
          disabled={isLoading}
          onClick={loadBooks}
          type="button"
        >
          {isLoading ? 'Refreshing…' : 'Refresh list'}
        </button>
      </div>

      <FeedbackMessage variant="error" role="alert">{errorMessage}</FeedbackMessage>

      <div className="table-card">
        {isLoading ? (
          <p className="table-state" role="status">Loading the catalogue…</p>
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Book code</th>
                  <th scope="col">Book name</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book, index) => (
                  <tr key={book.id || book.code || index}>
                    <td className="code-cell">{book.code || '—'}</td>
                    <td className="book-name-cell">{book.name || 'Untitled book'}</td>
                    <td>
                      {book.price === null || book.price === undefined
                        ? '—'
                        : Number.isFinite(Number(book.price))
                          ? Number(book.price).toLocaleString()
                          : book.price}
                    </td>
                  </tr>
                ))}
                {books.length === 0 && (
                  <tr>
                    <td className="empty-state" colSpan="3">
                      No books are currently available in the catalogue.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default BooksPage
