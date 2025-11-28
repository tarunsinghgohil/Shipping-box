import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import FormView from './views/FormView'
import ListView from './views/ListView'
import { BoxesProvider } from './state/BoxesContext'

export default function App() {
  return (
    <BoxesProvider>
      <div className="app">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<FormView />} />
            <Route path="/list" element={<ListView />} />
          </Routes>
        </main>
      </div>
    </BoxesProvider>
  )
}
