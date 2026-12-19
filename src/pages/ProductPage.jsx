import { useEffect, useState } from 'react';
import { ArrowLeft, Check, ShoppingBag, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';
import { getProduct } from '../services/products.js';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setProduct(null);
    getProduct(id, controller.signal)
      .then((data) => {
        if (!data || !data.id) throw new Error('We could not find that product. It may have moved.');
        setProduct(data);
      })
      .catch((requestError) => { if (requestError.name !== 'AbortError') setError(requestError.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id, attempt]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  if (loading) return <Loading label="Finding the details…" />;
  if (error) return <ErrorMessage message={error} onRetry={() => setAttempt((value) => value + 1)} />;
  if (!product) return <ErrorMessage message="We could not find that product." />;

  return (
    <section className="detail-page">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-image-panel"><span className="detail-image-note">SHOPFRONT / OBJECT {String(product.id).padStart(2, '0')}</span><div className="detail-image"><img src={product.image} alt={product.title} /></div><span className="detail-image-caption">A closer look at the details.</span></div>
        <div className="detail-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> {product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating"><span className="rating-star"><Star size={15} fill="currentColor" /></span><strong>{product.rating?.rate?.toFixed(1) || '—'}</strong><span>{product.rating?.count ? `${product.rating.count} reviews` : 'No reviews yet'}</span></div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price-row"><span className="detail-price">${Number(product.price).toFixed(2)}</span><span className="detail-tax-note">Taxes included where applicable</span></div>
          <button className="button button-dark detail-add" type="button" onClick={handleAdd}>{added ? <><Check size={17} /> Added to your bag</> : <><ShoppingBag size={17} /> Add to bag <span>${Number(product.price).toFixed(2)}</span></>}</button>
          <div className="detail-note"><span>✳</span><p>Thoughtful finds, ready for the everyday. Your bag stays saved on this device.</p></div>
        </div>
      </div>
    </section>
  );
}
