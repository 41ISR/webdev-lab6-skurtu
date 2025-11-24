import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BookCard from '../components/BookCard/BookCard.jsx'
import './Home.css'

export default function Home() {
  const [books, setBooks] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://anapioficeandfire.com/api/books')
      .then(r => r.json())
      .then(setBooks)
  }, [])

  return (
    <div className="home">
      <h2>Все книги серии</h2>
      <div className="books-grid">
        {books.map(book => (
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