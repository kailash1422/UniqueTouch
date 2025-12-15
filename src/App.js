import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import CategoryPage from './components/CategoryPage';
import ProductDetails from './components/ProductDetails';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import FloatingContact from './components/FloatingContact'; // New Import
import Collections from './components/Collections';
import { CartProvider } from './context/CartContext';

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Header />
          <CartSidebar />
          <FloatingContact /> {/* New Component */}
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<div style={{ paddingTop: '8rem' }}><Collections /></div>} />
              <Route path="/category/:id" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
