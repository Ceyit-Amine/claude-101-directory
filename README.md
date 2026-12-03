# Claude 101 — directory page (HTML / CSS / JS)

A single-page directory of free guides to master Claude, rebuilt in the
style of [claude101.com](https://claude101.com/): warm cream background,
serif display type, four level sections (Beginner, Intermediate, Advanced,
Expert) with 6 cards each in a 3-column grid.

## Files

- `index.html` — the page: hero + 24 guide cards
- `style.css` — all styling (cream/peach palette, dark Expert section)
- `script.js` — the small "Claude 101" wordmark that appears on scroll

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000

## Credit

All 24 cards link to the original guides by Ruben Hassid on his
Substack newsletter "How to AI" (ruben.substack.com). The guides
themselves live there — this page is only the directory that points
to them.
