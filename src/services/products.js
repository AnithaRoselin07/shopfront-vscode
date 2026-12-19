const API_BASE = 'https://fakestoreapi.com';

async function request(path, signal) {
  const response = await fetch(`${API_BASE}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`The store could not load this information (HTTP ${response.status}). Please try again.`);
  }
  return response.json();
}

export function getProducts(signal) {
  return request('/products', signal);
}

export function getProduct(id, signal) {
  return request(`/products/${encodeURIComponent(id)}`, signal);
}

export function getCategories(signal) {
  return request('/products/categories', signal);
}
