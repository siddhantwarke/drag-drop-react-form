import React from 'react'
import { Routes, Route } from 'react-router-dom'
import FormBuilder from './pages/FormBuilder'
import FormRenderer from './pages/FormRenderer'
import FormList from './pages/FormList'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<FormList />} />
        <Route path="/builder" element={<FormBuilder />} />
        <Route path="/builder/:id" element={<FormBuilder />} />
        <Route path="/form/:id" element={<FormRenderer />} />
      </Routes>
    </div>
  )
}

export default App
