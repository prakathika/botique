import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import SareePage from './pages/SareePage';
import LenghaPage from './pages/LenghaPage';
import KurtiPage from './pages/KurtiPage';
import CropTopsPage from './pages/CropTopsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/WishlistPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/saree" element={<SareePage />} />
            <Route path="/lengha" element={<LenghaPage />} />
            <Route path="/kurti" element={<KurtiPage />} />
            <Route path="/croptops" element={<CropTopsPage />} />
            <Route path="/product/:category/:productId" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
