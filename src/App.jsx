import { Link, Route, Routes } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Header from './components/Header.jsx';
import ShopPage from './pages/ShopPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" to="/">shopfront<span className="brand-spark">✳</span></Link>
      <p>A little edit of good things for every day.</p>
      <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">Product data by Fake Store API <ArrowUpRight size={14} /></a>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
