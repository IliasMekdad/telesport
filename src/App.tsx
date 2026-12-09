import type { FC } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DashboardPage } from './pages/DashboardPage'
import { CountryDetailPage } from './pages/CountryDetailPage'
import { StatusMessage } from './components/StatusMessage'

export const App: FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/country/:id" element={<CountryDetailPage />} />
        <Route path="*" element={<StatusMessage message="Page introuvable." showBackButton />} />
      </Routes>
    </BrowserRouter>
  )
}
