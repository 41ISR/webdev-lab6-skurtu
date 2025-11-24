import { Outlet, Link } from 'react-router-dom'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <header>
        <h1>Песнь Льда и Пламени</h1>
        <nav>
          <Link to="/">Главная</Link> • <Link to="/search">Поиск</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}