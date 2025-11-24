import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './BookDetails.css'

export default function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)

  useEffect(() => {
    fetch(`https://anapioficeandfire.com/api/books/${id}`)
      .then(r => r.json())
      .then(setBook)
  }, [id])

  if (!book) return <div className="loading">Загрузка книги...</div>

  return (
    <div className="book-details">
      <Link to="/" className="back">← Назад к списку</Link>
      <h1>{book.name}</h1>
      <div className="details-grid">
        <div><strong>Автор:</strong> {book.authors?.join(', ') || 'Джордж Р. Р. Мартин'}</div>
        <div><strong>ISBN:</strong> {book.isbn}</div>
        <div><strong>Издательство:</strong> {book.publisher}</div>
        <div><strong>Дата выхода:</strong> {book.released?.substring(0, 10)}</div>
        <div><strong>Страниц:</strong> {book.numberOfPages}</div>
        <div><strong>Страна:</strong> {book.country}</div>
        <div><strong>Персонажей в книге:</strong> {book.characters.length}+</div>
        <div><strong>POV-персонажей:</strong> {book.povCharacters.length}</div>
      </div>
    </div>
  )
}