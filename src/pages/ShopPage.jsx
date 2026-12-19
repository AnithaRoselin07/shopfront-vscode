import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { EmptyResults, ErrorMessage, Loading } from '../components/Feedback.jsx';
import { getCategories, getProducts } from '../services/products.js';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    Promise.all([getProducts(controller.signal), getCategories(controller.signal)])
      .then(([productData, categoryData]) => {
        if (!Array.isArray(productData) || !Array.isArray(categoryData)) throw new Error('The store returned an unexpected response. Please try again.');
        setProducts(productData);
        setCategories(categoryData);
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => (category === 'all' || product.category === category)
      && (!query || product.title.toLowerCase().includes(query)));
    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, category, search, sort]);

  const clearFilters = () => { setSearch(''); setCategory('all'); setSort('featured'); };

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT — VOL. 01</span>
          <h1>Good things,<br />for <em>every day.</em></h1>
          <p>Objects to wear, use and love. A little collection of finds for wherever the day takes you.</p>
          <a className="hero-cta" href="#collection">Explore the collection <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-aside" aria-label="Store collection note">
          <div className="hero-stamp"><span>✳</span><span>CURATED<br />FOR DAILY<br />LIVING</span></div>
          <div className="hero-aside-note"><span>01 / 04</span><span>A considered<br />collection</span></div>
        </div>
      </section>

      <section className="collection-section" id="collection">
        <div className="section-heading">
          <div><span className="eyebrow">THE SHOP</span><h2>Find your <em>thing.</em></h2></div>
          {!loading && !error && <span className="result-count">{visibleProducts.length} pieces</span>}
        </div>
        <div className="filter-bar" aria-label="Product filters">
          <label className="search-field"><Search size={17} /><span className="sr-only">Search products</span><input type="search" placeholder="Search the collection" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <div className="filter-controls">
            <label className="select-control"><SlidersHorizontal size={15} /><span className="sr-only">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label className="select-control"><span className="sr-only">Sort products</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Sort: featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
          </div>
        </div>

        {loading ? <Loading label="Gathering the collection…" /> : error ? <ErrorMessage message={error} onRetry={() => setAttempt((value) => value + 1)} /> : visibleProducts.length ? (
          <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
        ) : <EmptyResults reset={clearFilters} />}
      </section>
    </>
  );
}
