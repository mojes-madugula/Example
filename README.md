# Valentine's Day Multi-Page Site

This project includes three simple HTML pages for a Valentine's Day celebration site: a hero/landing page, a scrolling surprise note, and a photo placeholder gallery.

## Pages
- `index.html`: Hero banner, CTA button, countdown, featured gifts grid, gallery/testimonials, RSVP form, and footer.
- `surprise.html`: Auto-scrolling placeholder paragraph + button to the photo page.
- `photos.html`: Placeholder photo grid with captions to replace later.

## Quick customization
Update the following values to personalize the site:

- **Hero headline**: `index.html` → `<h1>Happy Valentine's Day!</h1>`
- **Subheadline**: `index.html` → `.subheadline` text under the hero
- **CTA button**: `index.html` → anchor with label "Click here for surprise"
- **Countdown target**: `script.js` → `eventDate` (default: `2026-02-14T00:00:00-05:00`)
- **Scrolling message**: `surprise.html` → replace the paragraph inside `.scroll-box__content`
- **Photo placeholders**: `photos.html` → replace `.photo-grid__placeholder` blocks with images

### Colors & fonts
Edit CSS variables at the top of `styles.css`:
- `--color-primary` (default `#e83e8c`)
- `--color-accent` (default `#ffb6c1`)
- `--font-heading` / `--font-body`

### Image recommendations
Add images in an `images/` folder and update markup with `img` tags.
Suggested filenames + alt text:
- `images/hero-roses.jpg` — "Bouquet of pink roses"
- `images/couple-hands.jpg` — "Couple holding hands"
- `images/chocolate-box.jpg` — "Assorted Valentine chocolates"

Suggested Unsplash keywords: **"valentine hearts", "couple holding hands", "roses closeup"**.

## Form integration
The RSVP form is client-side only by default. To connect it to a backend:
- Add a `form` `action` attribute (e.g., `/thank-you` or `mailto:you@example.com`).
- Or add Netlify Forms attributes (`data-netlify="true"` and a hidden `form-name`).

## Deployment
1. Copy the files to any static hosting provider (GitHub Pages, Netlify, Vercel, etc.).
2. Ensure `index.html` is at the root.
3. Upload your `images/` folder with the new photos.

## Accessibility & SEO checklist
- [ ] Ensure color contrast remains readable.
- [ ] Verify visible focus styles on buttons/links.
- [ ] Provide descriptive `alt` text for all images.
- [ ] Keep one `<h1>` per page and use semantic sections.
- [ ] Update `meta` description, OG image, and Twitter card tags for social sharing.

## Defaults used (since none were provided)
- Page title: "Valentine's Day Celebration"
- Countdown: `2026-02-14T00:00:00-05:00`
- Fonts: "Playfair Display" (headings) and "Inter" (body)
- Tone: warm, romantic, joyful
