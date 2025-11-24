import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BookCard from '../components/BookCard/BookCard.jsx'
import './SearchPage.css'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const timer = setTimeout(() => {
      fetch(`https://anapioficeandfire.com/api/books?name=${encodeURIComponent(query)}`)
        .then(r => r.json())
        .then(setResults)
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="search-page">
      <h2>Поиск по названию</h2>
      <input
        type="text"
        placeholder="Например: Dance with Dragons"
        value={query}
        onChange={e => setQuery(e.target.value)}
        autoFocus
      />
      <div className="books-grid">
        {results.length === 0 && query && <p>Ничего не найдено</p>}
        {results.map(book => (
          <BookCard
            key={book.url}
            book={book}
            onClick={(id) => navigate(`/book/${id}`)}
          />
        ))}
      </div>
    </div>
  )
}