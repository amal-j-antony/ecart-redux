import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Header from './components/Header'
import Footer from './components/Footer'
import PageNotFound from './pages/PageNotFound'
import ViewProduct from './pages/ViewProduct'
import { useDispatch, useSelector } from 'react-redux'
import { add } from './redux/apiSlice'


function App() {


  return (
    <>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path='/view/:id' element={<ViewProduct />} />
        <Route path='/*' element={<PageNotFound />} />
      </Routes>
      
    </>
  )
}

export default App
