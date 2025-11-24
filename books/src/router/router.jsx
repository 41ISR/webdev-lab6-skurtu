import { Routes, Route } from 'react-router-dom'
import Layout from '../pages/Layout.jsx'
import Home from '../pages/Home.jsx'
import SearchPage from '../pages/SearchPage.jsx'
import BookDetails from '../pages/BookDetails.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="book/:id" element={<BookDetails />} />
      </Route>
    </Routes>
  )
}