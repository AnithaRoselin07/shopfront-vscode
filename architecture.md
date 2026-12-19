# Architecture and design

## Product direction

This project implements the supplied React e-commerce milestone as a client-side storefront. The Fake Store API is the only product and category source; cart state remains local to the browser and is persisted to `localStorage`. The application has no account system, checkout, or backend because those are outside the assignment.

## Design

Three possible visual directions were considered: a restrained editorial catalog (0.04), a vivid streetwear marketplace (0.03), and a soft pastel boutique (0.02). The chosen direction is a restrained editorial catalog, with a warm paper background, ink typography, vivid acid-lime accent, generous negative space, and a considered product rail. It feels like an independent modern essentials shop rather than a generic admin interface.

- **Design movement:** Contemporary editorial retail with Swiss-inspired typography and gallery-like product photography.
- **Core principles:** Products first; clear hierarchy; tactile, purposeful controls; responsive without sacrificing whitespace.
- **Color philosophy:** Warm off-white gives the catalog a paper-like quality, near-black anchors text, and a bright citrus accent makes key actions unmistakable.
- **Layout paradigm:** A narrow left-aligned introduction leads into a flexible product gallery; filters sit in a horizontal control band and remain usable on narrow screens.
- **Signature elements:** A custom outlined sunburst/shop mark; large editorial headline with italic serif phrase; small lime pill labels and circular icon controls.
- **Interaction philosophy:** Immediate feedback, visible cart count, direct quantity controls, and no hidden shopping state.
- **Animation:** Short opacity/translate entrances and hover lift on cards; reduced-motion preferences are respected; controls avoid distracting motion.
- **Typography:** System sans-serif for navigation and UI paired with Georgia for editorial italic accents. Display headings use tight tracking and a heavy weight.
- **Brand essence:** A straightforward edit of useful everyday finds for curious shoppers. Personality: considered, warm, direct.
- **Brand voice:** Headlines are short and confident; interface copy is plain and helpful. Examples: “Good things, for every day.” and “Your bag is ready when you are.”
- **Wordmark & logo:** “shopfront” wordmark accompanied by a small custom four-ray sun/shop glyph, rendered in the app rather than a downloaded logo.
- **Signature brand color:** Citrus `#c9f05a`.

## Stack and data flow

- React 18 with functional components and hooks; Vite provides local development and production builds.
- React Router handles `/`, `/product/:id`, `/cart`, and the catch-all 404 route.
- `src/services/products.js` contains the API boundary and response validation.
- `ShopPage` loads products and categories with `useEffect`, then applies search, category, and price sort locally.
- `CartContext` shares cart state and operations across routes. `src/utils/cart.js` is the pure cart calculation/update layer and is covered by Vitest tests.
- Product detail fetches the selected product by ID; loading, API errors, and unknown product IDs are handled explicitly.
- `localStorage` persistence is browser-only, with defensive handling for unavailable or malformed storage.
- Product images are served by Fake Store API; no third-party UI template or component library is used.

## Project structure

```text
src/
  components/  Shared navigation, product cards, footer, and status UI
  context/     Shared shopping cart state
  pages/       Home, product detail, cart, and 404 routes
  services/    Fake Store API requests
  utils/       Pure cart helpers
  App.jsx      Routes and shared app shell
  main.jsx     React entry point
  styles.css   Responsive storefront design system
public/
  manus-routes.json  Declared public page routes
 tests/        Cart behavior tests
```
