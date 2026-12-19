import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { ContinueShoppingLink } from '../components/Feedback.jsx';

export default function CartPage() {
  const { items, itemCount, subtotal, setQuantity, removeFromCart } = useCart();

  return (
    <section className="cart-page">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Keep browsing</Link>
      <div className="cart-heading"><div><span className="eyebrow">YOUR EDIT</span><h1>Your <em>bag.</em></h1></div><span className="cart-item-count">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span></div>
      {items.length === 0 ? (
        <div className="empty-cart"><div className="empty-cart-mark">✳</div><span className="eyebrow">NOTHING IN HERE — YET</span><h2>Your bag is taking a little break.</h2><p>When something catches your eye, it’ll be right here.</p><ContinueShoppingLink /></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            <div className="cart-list-labels"><span>PRODUCT</span><span>QUANTITY</span><span>TOTAL</span></div>
            {items.map((item) => (
              <article className="cart-row" key={item.id}>
                <div className="cart-product"><Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.image} alt="" /></Link><div className="cart-product-copy"><span className="cart-category">{item.category}</span><Link to={`/product/${item.id}`} className="cart-product-title">{item.title}</Link><span className="cart-unit-price">${Number(item.price).toFixed(2)} each</span></div></div>
                <div className="quantity-control" aria-label={`Quantity for ${item.title}`}><button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.title} quantity`}><Minus size={14} /></button><span>{item.quantity}</span><button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.title} quantity`}><Plus size={14} /></button></div>
                <div className="cart-line-total"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}><Trash2 size={15} /><span>Remove</span></button></div>
              </article>
            ))}
          </div>
          <aside className="order-summary"><span className="eyebrow">THE TOTAL</span><div className="summary-line"><span>Subtotal · {itemCount} {itemCount === 1 ? 'item' : 'items'}</span><strong>${subtotal.toFixed(2)}</strong></div><div className="summary-line summary-muted"><span>Shipping</span><span>Calculated at checkout</span></div><div className="summary-grand"><span>Grand total</span><strong>${subtotal.toFixed(2)}</strong></div><p className="summary-note">Cart total shown before any shipping costs.</p><Link to="/" className="button button-dark summary-continue">Continue shopping <span aria-hidden="true">↗</span></Link><p className="cart-persistence-note">Your bag is saved automatically on this device.</p></aside>
        </div>
      )}
    </section>
  );
}
