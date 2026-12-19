# Shopfront — E-Commerce Storefront

A responsive React storefront built to the supplied **Milestone Project 2: E-Commerce Storefront** brief. It fetches real product and category data from the free [Fake Store API](https://fakestoreapi.com), and keeps shopping-cart state in React with localStorage persistence.

## Features

The home page lists API products with images, titles, prices, and ratings. Shoppers can search by title, filter by API category, and sort by price. Product details are available at `/product/:id`. The cart at `/cart` supports adding, removing, and changing quantities; it displays line totals, a grand total, a live bag count, and an empty state. Loading and friendly error states are included, and unknown routes show a 404 page. Layouts adapt to mobile, tablet, and desktop.

## Tech stack

React 18, Vite, React Router, Context API, hooks, plain CSS, Fake Store API, Vitest, and lucide-react icons. The product API requires no key. No server or database is required for this assignment.

## Open in VS Code

Extract/open this folder in VS Code, then open its integrated terminal at the project root. Install Node.js (LTS) if it is not installed. Run:

```bash
npm install
npm run dev
```

Open the local URL Vite prints (normally `http://localhost:5173`). The API needs an internet connection. Product images are provided by Fake Store API.

## Check the project

```bash
npm test       # run cart behavior tests
npm run build  # production build; output is in dist/
npm run dev    # start the local development server
```

## GitHub: create and push your own repository

Create an empty repository on GitHub (for example, `shopfront-ecommerce-storefront`) without adding a README, license, or `.gitignore` there. Then from this folder, run the following commands, replacing the URL with your own repository's HTTPS or SSH URL:

```bash
git init
git add .
git commit -m "Build responsive Fake Store API storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

GitHub authentication is required to push. Do not commit access tokens, `.env` files, or `node_modules`. The assignment asks for at least 12 meaningful commits; create those as you implement and review real incremental changes rather than fabricating commit history.

## Deployment

The brief suggests Vercel or Netlify. Import the GitHub repository in either service, choose the Vite preset if asked, use `npm run build` as the build command and `dist` as the output directory. Their SPA rewrite/fallback setting may be required so direct visits to `/product/:id` and `/cart` resolve to `index.html`. Add the resulting live URL here after deployment.

## Assignment checklist

The source is organized into reusable components, pages, shared cart context, API service helpers, cart utilities, and automated tests. All 13 core and should-have requirements in the supplied brief are represented in `requirements.md`.

## AI-use note

AI assistance was used to help scaffold and implement parts of the React application, CSS, tests, and documentation. The project owner should review the implementation, understand each component, and be prepared to explain it during the brief's suggested viva.

## Screenshots and live URL

Add your own desktop/mobile screenshots and deployed URL here after running and deploying the app.
