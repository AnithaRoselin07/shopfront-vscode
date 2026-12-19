# Requirements

This project follows the supplied “Milestone Project 2: E-Commerce Storefront (React)” Word document.

## Core requirements

- [x] React app built with reusable functional components and hooks.
- [x] Fetch product data from `https://fakestoreapi.com/products`; show image, title, price, and rating.
- [x] Display loading and friendly error states for network requests.
- [x] Product detail route `/product/:id` with description, image, category, and rating.
- [x] Add-to-cart actions on product cards and the details page.
- [x] Cart route `/cart` with image, title, unit price, quantity, increase/decrease/remove, line total, and grand total.
- [x] Live navigation cart badge showing total item quantity.
- [x] Home/products, product details, cart, and 404 routes without full-page navigation.
- [x] Responsive layout for mobile, tablet, and desktop.

## Should-have requirements

- [x] Category filter populated from `/products/categories`.
- [x] Product-title search while typing.
- [x] Price sort, low-to-high and high-to-low.
- [x] Cart persistence through `localStorage`.
- [x] Friendly empty-cart state with a Continue Shopping link.

## Technical rules and deliverables

- Functional components and hooks only; stable product IDs are used as list keys.
- React Router, Context API, and plain CSS; no UI component/template library.
- Product list comes from the API; it is not hard-coded.
- Cart is maintained in React state and is never written to the API.
- Include `.gitignore`, README setup steps, an AI-use note, and commands to run/build/test.
- The owner must connect a GitHub repository, create their own commit history, and deploy to Vercel or Netlify to complete those account-specific deliverables.
