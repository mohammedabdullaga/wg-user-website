import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Redeem from './pages/Redeem'
import Subscription from './pages/Subscription'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="app-root">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Redeem/>} />
          <Route path="/s/:token" element={<Subscription/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
