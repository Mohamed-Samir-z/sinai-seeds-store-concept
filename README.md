# بذرة سيناء | Sinai Seeds storefront (design concept)

A mobile-first Arabic (RTL) online store concept for a seeds company, built as one of several design options to show a client.
The visual language (app-like storefront: sticky header, hero banner with a call to action, pill search, rounded category tiles,
two-column product cards with a cart button, floating bottom navigation, bottom-sheet cart and product details) follows a
storefront design the owner liked. Name, brand colours (deep green and orange), products and artwork are original.

## What is inside
| File | Purpose |
| --- | --- |
| `index.html` | Page structure: header, hero, search, categories, product grid, bottom nav, cart and product sheets |
| `style.css` | Styling. CSS variables at the top control the palette. Responsive: 2 columns on phones, 3 on tablets, 4 on desktop |
| `app.js` | Product data, SVG artwork, category filter, search, cart (saved in the browser), WhatsApp checkout |

## Features
- Home, categories, cart and orders views, with a bottom navigation bar
- Live search and category filter
- Product sheet with pack-size choice, and a cart sheet with quantity controls and a running total
- Cart and the order list are saved in the browser (`localStorage`). No server and no database
- Checkout opens WhatsApp with the order text filled in
- Product art is drawn in SVG, so there are no external images or fonts to load

## Edit it
- Products and categories: the `P` and `CATS` arrays in `app.js`. Prices are sample prices.
- WhatsApp number: the `WA` constant at the top of `app.js` (currently a placeholder `201000000000`, replace before going live).
- Colours: `:root` in `style.css`.

## Run locally
Open `index.html`, or run `python3 -m http.server` in this folder.

## Deploy
Static site. Deployed on Cloudflare Workers static assets, see the live link in the repo description.

## Status
Design concept for client review. Not connected to a real catalogue, payments or stock.
