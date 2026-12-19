import { Link } from 'react-router-dom';

export function Loading({ label = 'Finding the good things…' }) {
  return <div className="feedback" role="status"><span className="loader" /><p>{label}</p></div>;
}

export function ErrorMessage({ message, onRetry }) {
  return <div className="feedback feedback-error" role="alert"><span className="feedback-kicker">A little hiccup</span><h2>We couldn’t load the store.</h2><p>{message || 'Please check your connection and try again.'}</p>{onRetry && <button className="button button-dark" type="button" onClick={onRetry}>Try again</button>}</div>;
}

export function EmptyResults({ reset }) {
  return <div className="empty-results"><span className="feedback-kicker">Nothing in this corner</span><h2>No products found.</h2><p>Try another search or browse the full collection.</p><button className="text-button" type="button" onClick={reset}>Clear filters</button></div>;
}

export function ContinueShoppingLink() {
  return <Link className="button button-dark" to="/">Continue shopping <span aria-hidden="true">↗</span></Link>;
}
