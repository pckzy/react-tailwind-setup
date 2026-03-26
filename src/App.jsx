import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NewPage from './pages/NewPage'

const App = () => {
  return (
    <Routes>
      <Route path="/home" element={<HomePage />} />
      <Route path="/new" element={<NewPage />} />

      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}

export default App
