import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <section className="not-found"><span className="eyebrow">ERROR 404 — LOST IN THE AISLES?</span><h1>This page is<br /><em>out of stock.</em></h1><p>Looks like this link wandered off. Let’s get you back to the good things.</p><Link className="button button-dark" to="/">Back to the shop <span aria-hidden="true">↗</span></Link></section>;
}
