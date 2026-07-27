# MFE E‑Commerce

A minimal micro-frontend e-commerce example using Vite + React and a small Turbo monorepo.

## Overview

- `shell` — the host app (renders header and composes remote MFEs).
- `products` — product micro-frontend exposing a `ProductList` component.
- `cart` — (optional) another micro-frontend for cart functionality.

This repository demonstrates a simple micro-frontend layout where `shell` consumes remote components (module federation / runtime imports) from the `products` app.

## Prerequisites

- Node.js (LTS recommended, 16+ or 18+)
- npm

## Install

From the repository root:

```bash
npm ci
```

## Development

Start all apps in parallel (uses Turbo):

```bash
npm run dev
```

Run a single app (example: shell):

```bash
cd apps/shell
npm run dev
```

By convention in this workspace, the `shell` app runs on port `3000` and the `products` app runs on `3001` (see app index/README files for overrides).

Open the shell in your browser to preview the integrated experience, e.g. `http://localhost:3000`.

## Build

Build all apps:

```bash
npm run build
```

## Styling and UI

The styling is implemented per-app using local CSS files. Notable files to review or tweak:

- `apps/shell/src/index.css` — global theme variables for the shell.
- `apps/shell/src/App.css` — shell layout and header styles.
- `apps/products/src/ProductList.css` — product card styles and layout.

If you want a consistent theme across MFEs, export shared CSS variables or a shared CSS file and import it in each app's root.

## Extending the product cards

If you want product cards to look more like a production storefront (images, ratings, badges, quick view), I can:

- Add placeholder thumbnail images and responsive grid breakpoints.
- Add an Add-to-cart handler that communicates with the `shell` host via a simple event or a shared store.
- Implement a product details modal / quick view.

Ask me to implement any of the above and I will scaffold it.

## Contributing

Feel free to open PRs or add issues. Keep changes small and focused; run `npm run dev` locally to verify UI updates.

## License

This project is unlicensed by default — add a `LICENSE` file if you intend to publish this repository.
