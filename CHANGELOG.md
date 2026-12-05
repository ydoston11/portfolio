# Changelog

## 2026-12-05 — v6.1
- Wording: "financial-crime risk data" becomes "compliance reports" in the role line, tagline and meta descriptions. The tagline now reads "I build the regulatory and compliance reports a bank submits, and I can prove the numbers are right."
- Removed the Najot Ta'lim teaching line, which was out of date.
- Items not yet earned or published (dbt, CAMS, AWS, and the dbt repo marked coming soon) now use dashed, greyed cards with a dashed status pill. The dbt card shows Dec 2026 · Exam scheduled.
- The Tableau Desktop Foundations card has an image slot (`assets/certs/salesforce-tableau-desktop-foundations.webp`) and a hidden "Verify credential" link. Each appears only when its file or URL is supplied.

## 2026-12-05 — v6 (sand and sage, soft)
- Palette: sand background `#f6f3ec`, warm-white cards `#fffdf8`, sage accent `#4a6855` (hover `#3c5646`), soft sage `#e1eae2`, ink `#262b27`, body `#535a54`, meta `#666e68`. Every text pair passes WCAG AA.
- Soft style: rounded cards (14 px corners) with faint sage-tinted shadows, a gentle 2 px lift on hover (no more dimming of the other cards), pill buttons and tags, a soft-sage active nav pill, and medium-weight headings.
- Experience and project tech lines are now tag pills. The Skills list and Training sit in soft cards.
- Favicon recoloured to sage.
- Checked at 1440, 1280, 1024 and 390 px: no horizontal overflow, no date/title overlap, and the left column fits the screen height.

## 2026-11-19 — deploy prep
- Moved the site into `public/`, so docs and tools aren't published.
- CSP now allows Cloudflare Web Analytics: `script-src https://static.cloudflareinsights.com`, `connect-src https://cloudflareinsights.com`.

## 2026-11-18 — v5.4
- Added the real certificate thumbnails, generated from the six Udemy PDFs (640 px wide, WebP q72, 11–39 KB each), to `assets/certs/`. They replace the "Udemy" placeholder. Every title, date and hour count was checked against the PDF.
- No thumbnail was made for Excel Pro Tips, because it is excluded on purpose.

## 2026-11-18 — v5.3
- Removed the automatic dark theme. The site is always ivory, whatever the visitor's OS or browser setting.

## 2026-11-18 — v5.2
- Rebuilt Training as its own smaller section below Certifications. Cards show course, provider, month and year, hours, thumbnail and a "View certificate" link, sorted newest first. The data lives in `data/training.json`; set `show: false` to hide a course without deleting it.
- Hidden for now (`show: false`): SQL for Data Analysis: Beginner (2021) and The Practical BPMN 2.0 Master Class (1.5 h). Shown: Tableau, Advanced SQL, Pentaho and Power BI. Excel Pro Tips and the Forex courses are left out on purpose.
- Thumbnails load from `assets/certs/<certificate_id>.webp`, and a "Udemy" placeholder appears until they exist. `tools/make_thumbs.py` builds them from the certificate PDFs (640 px wide, WebP q72).
- Udemy certificate links are NOT click-tested yet.
- Layout: the text column is wider (main column up to 680 px, label column 112 px), so project and certification text runs about 494 px wide on desktop instead of 402 px and the cards are shorter. Checked at 1440, 1280, 1024, 768 and 390 px wide: no horizontal overflow, and the left column fits the screen height.

## 2026-11-18 — v5.1
- Brought the content in line with the handoff rules. Email is now assembled by JavaScript, the relocation wording and internal report codes are gone, official job titles are restored, the private repo is no longer linked, and the generated CV PDF has been removed.
- Fixed the Projects layout: entries without a date had their text squeezed into the 116 px date column. Every entry now has a label, and the text column is 340–460 px wide.
- Added sections: Training (smaller), Contact, and a stack list in About. The nav now follows the handoff order.
- Added an automatic dark theme, a print stylesheet, 404.html, favicon.svg, `_headers` (strict CSP), robots.txt and sitemap.xml.
- The "Download CV" button appears only when `cv/Doston-Yusupov-CV.pdf` is deployed.
