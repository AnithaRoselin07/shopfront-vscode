import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Header() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Shopfront home">
        <span className="wordmark-icon" aria-hidden="true">✳</span><span>shopfront</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Shop</NavLink>
        <a className="nav-link nav-api" href="https://fakestoreapi.com" target="_blank" rel="noreferrer">About the data <ArrowUpRight size={13} /></a>
      </nav>
      <Link className="bag-link" to="/cart" aria-label={`Shopping bag, ${itemCount} items`}>
        <ShoppingBag size={18} strokeWidth={1.8} />
        <span className="bag-label">Bag</span>
        <span className="bag-count">{itemCount}</span>
      </Link>
    </header>
  );
}
