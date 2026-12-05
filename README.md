# ECommerce Front End

A responsive, static storefront experience built with semantic HTML, CSS, and vanilla JavaScript. The project explores the core surfaces of an online shop, including product discovery, product details, navigation, blog content, contact information, and a cart view.

## What it includes

- Home page with featured products and promotional sections
- Shop page with product cards and product-detail navigation
- Product detail page with thumbnail image selection
- Blog, about, contact, and cart pages
- Responsive navigation for smaller screens
- Reusable product and navigation styling

## Run locally

No build step is required.

1. Clone the repository.
2. Open `index.html` in a browser, or serve the repository with any static file server.
3. Navigate through `shop.html`, `sproduct.html`, `blog.html`, `about.html`, `contact.html`, and `cart.html`.

Keep the `Pictures/`, `styles.css`, and `index.js` files alongside the HTML pages. The project loads Font Awesome from a public CDN for interface icons.

## Project structure

- `index.html` — storefront landing page
- `shop.html` — product listing
- `sproduct.html` — product details and image gallery
- `blog.html`, `about.html`, `contact.html`, `cart.html` — supporting storefront pages
- `styles.css` — responsive visual system
- `index.js` — navigation and product-gallery interactions
- `Pictures/` — product and interface imagery

## Current scope

This is a frontend storefront prototype. It does not connect to payment, inventory, authentication, or order-management services. Product data and cart behavior are currently represented in the page markup and browser interactions.

## Verification

Check the following flows after opening the site:

- Open the shop page and navigate to a product detail page.
- Select each product thumbnail and confirm the main image changes.
- Open and close the mobile navigation at a narrow viewport.
- Visit every page from the primary navigation and confirm local assets load.
