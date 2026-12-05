# dostonyusupov.com

Static site with no build step: plain HTML, CSS and about 30 lines of JS. For Cloudflare Pages, use no framework preset, leave the build command empty, and set the output directory to `/`.

- `index.html` holds all content. Comments marked `VERIFY` are drafts to replace from the CV.
- `styles.css` has the ivory/jasmine palette at the top; always ivory, no dark mode.
- `main.js` assembles the email, shows the CV button only if the PDF exists, and highlights the active nav item.
- `_headers` sets the CSP (`script-src 'self'`) and security headers.
- To publish the CV, add `cv/Doston-Yusupov-CV.pdf` and the button appears automatically.
- `data/training.json` holds the Udemy course certificates. Set `show: false` to hide one. `main.js` renders them newest first.
- `assets/certs/` holds the certificate thumbnails, named `<certificate_id>.webp`. Build them with `python tools/make_thumbs.py <pdf-folder>` (needs `pip install pymupdf pillow`). `tools/` is not needed on the live site.

## Repository layout

- `public/` is the website. It is the only folder Cloudflare publishes (build output directory = `public`, no build command).
- `tools/` and the docs stay in the repo but are not published.
- Put the CV at `public/cv/Doston-Yusupov-CV.pdf`. The Download CV button appears automatically once it exists.
