// Resolve a public/ asset path against Vite's base URL so runtime <img> src
// values work both at the site root (local dev, base "/") and under a sub-path
// (GitHub Pages project site, base "/whale-shark/"). Vite only rewrites asset
// URLs in index.html and bundled imports — not string literals in JSX — so any
// image referenced by a runtime string must go through this helper.
export const asset = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path
