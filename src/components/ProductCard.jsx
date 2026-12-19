import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const rating = product.rating?.rate;
  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
        <div className="product-image-wrap"><img src={product.image} alt={product.title} loading="lazy" /></div>
        <span className="product-view-icon"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="product-info">
        <div className="product-meta"><span>{product.category}</span><span className="rating"><span aria-hidden="true">★</span> {rating ? rating.toFixed(1) : '—'}</span></div>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-bottom">
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          <button className="add-button" type="button" onClick={() => addToCart(product)} aria-label={`Add ${product.title} to bag`}><Plus size={17} /><span>Add</span></button>
        </div>
      </div>
    </article>
  );
}
