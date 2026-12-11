# EduMatch — v6: ROYGBIV color modes

- New **COLOR MODE** picker in the sidebar (above Night mode / Log out): Classic coral, Red, Orange, Yellow, Green, Blue, Indigo, Violet.
- Every color mode has its own light and night version, so the Night mode switch still works with each one.
- Page background, glow blobs, buttons, hero card, logo, progress, dropdown highlights and the phone browser-bar color all follow the chosen color. Choice is remembered (localStorage `em_accent`).
- The duck sign-in screen keeps its warm lamp look; its buttons/links follow the saved color.
- Links use `?v=6`.
- To add a new color: copy one `:root[data-accent="..."]` pair at the bottom of `style.css`, add a swatch button in `index.html` and the name in `ACCENTS` in `extras.js`.

## v7 — Figma Make style dashboard
- Home is redesigned: dark hero panel (greeting + profile-completion "balance" card with ring and Schools / Scholarships / Provinces strip), overlapping quick-action row, promo banner, "Your progress" activity list, and the week card.
- Phones get a floating pill tab bar (Home, Exams, Reviewers, Profile).
- All colors follow the ROYGBIV color mode and Night mode. Links use `?v=7`.
