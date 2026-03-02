import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Front from './Front'
import Products from './Products'
import Navbar from './Navbar'
import Footer from './Footer'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetail from "./ProductDetail.jsx";
function App() {
  


  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Front />
              <Products />
            </>
          }
        />

        
       <Route path="/product/:id" element={<ProductDetail />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}


export default App
