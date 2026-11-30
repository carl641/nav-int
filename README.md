# Navigator International — static HTML site

Plain HTML/CSS/JS rebuild of the Lovable (React/TanStack) site, served by GitHub Pages at https://carl641.github.io/nav-int/. No build step. The original Lovable project source is kept in `lovable/` for reference.

- `*.html` — one file per page (header and footer are repeated in each file; edit all pages when changing them)
- `css/styles.css` — all styles; brand colors are CSS variables at the top
- `js/main.js` — mega menu, mobile menu, carousels, About-page office map, contact form, Hill AFB gallery + lightbox
- `images/` — see `images/README.md` for the files to add

Notes:
- The contact form has no backend yet; it only shows the "thanks" message. Hook it up in `js/main.js` (see TODO).
- Pages with "Lorem ipsum" copy still to write: Home, Careers, Contact, Global Construction, Government Services, Procurement Services.
