import './BookCard.css'

export default function BookCard({ book, onClick }) {
  const title = book.name || 'Без названия'
  const pages = book.numberOfPages || '—'
  const year = book.released ? book.released.substring(0, 10) : '—'

  return (
    <div className="book-card" onClick={() => onClick(book.url.split('/').pop())}>
      <h3>{title}</h3>
      <p className="author">Джордж Р. Р. Мартин</p>
      <div className="info">
        <span>Страниц: {pages}</span>
        <span>Год: {year}</span>
      </div>
    </div>
  )
}