# Homes & Beyond — Vue Property Listings

A lightweight Vue 3 single-page application showcasing short-term rental properties for a Cape Town startup.

## Features

- Dynamic property listing cards
- Search by title or location
- Sort by price (low-to-high / high-to-low)
- Favorite bookmarking on each card
- Not Available badge for unavailable listings
- Responsive grid layout

## Installation

```bash
cd week9_ex03_vuejs_property_listings
npm install
```

## Run locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Project structure

- `index.html` — app entry point
- `package.json` — dependencies and scripts
- `vite.config.js` — Vite configuration
- `src/main.js` — app bootstrap
- `src/App.vue` — main application view and filtering logic
- `src/components/PropertyCard.vue` — reusable property card component
- `src/styles.css` — global styles

## Notes

This app is built with Vue 3 and Vite. It uses local data only and no external APIs.

## Screenshot

![App screenshot](screenshot.png)

> Add a screenshot file named `screenshot.png` in the project folder after launching the app.
