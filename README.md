# iziLearn

A simple, responsive landing page for a learning platform built with plain HTML, CSS and JavaScript.

---

## Project overview

`iziLearn` is a static front-end prototype for an online learning platform. It provides a polished landing/marketing page with sections for features, services, courses, contact and a newsletter form. The project uses no build tools — just plain `HTML`, `CSS`, and `JavaScript`.

## Features

- **Responsive hero & navigation:** a fixed navbar and full-screen hero section.
- **Feature cards with pagination:** client-side control to show/hide feature items (`script.js`).
- **Courses slider:** stacked card slider for course overviews with previous/next controls.
- **Contact & newsletter forms:** static UI forms (no server-side handling included).
- **Accessible static asset folder:** images and nested demo assets included in the `images/` folder.

## Tech stack

- HTML5
- CSS3 (responsive + custom fonts via Google Fonts)
- Plain JavaScript (DOM manipulation)

## Files you should know

- `Izilearn.html` — main entry page (open this to view the site)
- `Izilearn.css` — stylesheet for the site
- `script.js` — client-side behavior (feature pagination & course slider)
- `images/` — image assets used by the site
- `public/` — (empty/auxiliary folder included in the workspace)

There is also a nested demo project under `images/product-list-with-cart-main/product-list-with-cart-main/` which contains an example product-list/ecommerce demo (data.json, assets, README files).

## Run locally

No build step is required. You can open the site directly, or run a lightweight static server.

Open directly (quickest)

1. Double-click `Izilearn.html` or open it in your browser.

Serve with Python (recommended for correct asset paths):

```bash
# from the project root
python -m http.server 8000
# then open http://localhost:8000/Izilearn.html
```

Or use VS Code Live Server extension.

## Development notes

- The features grid pagination and course slider are implemented in `script.js` and rely on CSS classes like `.hidden`, `.active`, `.prev`, `.next`.
- The contact and newsletter forms are static HTML; to make them functional, wire them to a backend endpoint or a service like Formspree, Netlify Forms, or a serverless function.
- Fonts are loaded using Google Fonts in the HTML head.

## Contributing

- Fork or clone the repository.
- Make changes on a feature branch and open a PR with a short description.
- Suggested improvements: accessibility (ARIA attributes), form validation & backend integration, mobile-first CSS refinements, unit tests for custom JS.

## License

This repository does not include an explicit license. Add a `LICENSE` file if you want to specify reuse permissions (MIT is a common choice).

## Contact

Project contact in the UI is `support@izilearn.com` (placeholder). Update `Izilearn.html` and contact handling before publishing.

---

Enjoy building — let me know if you want a CI, deployment config, or a backend integration for the forms.
