import type { FC } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { CountryDetailPage } from './pages/CountryDetailPage'

export const App: FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/country/:id" element={<CountryDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}
