
import './App.css'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import Navbar from './components/Navbar'
import ProductDetail from './pages/ProductDetail'

function App() {
  

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:name" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </>
  )
}

export default App
