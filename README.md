# Pulse Promotions SA Website

Simple one-page static website for Pulse Promotions SA, ready for GitHub Pages.

## Files

- `index.html` - Main site content and structure
- `styles.css` - Styling (responsive, white/blue/purple theme)
- `script.js` - Mobile menu and footer year

## Before publishing

Update these placeholders in `index.html`:

1. **Instagram link/handle** - Search for `pulsepromotionssa` and confirm the exact Instagram URL/handle.
2. **Contact form (FormSubmit)** - The form posts to `https://formsubmit.co/pulsepromotionssa@gmail.com`. On the first live submission, FormSubmit sends an activation email to that address. Click the activation link once, and submissions will be delivered to the inbox. The email address can be changed in the form `action`.
3. **Gallery photos** - Replace the gallery placeholders with real images. Recommended: create `images/gallery/` and add images, then replace placeholder `<figure>` blocks with:
   ```html
   <figure class="gallery-item">
     <img src="images/gallery/photo-1.jpg" alt="Describe the event">
   </figure>
   ```
4. **Testimonials** - Replace the placeholder testimonial cards with real client quotes.
5. **Logo** - The current logo is a simple pulse SVG placeholder. Replace it with your final logo when ready.

## Deploy to GitHub Pages

1. Create a GitHub repository (or use an existing one).
2. Add these files to the repository root.
3. In GitHub: **Settings > Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose your branch (usually `main`) and folder `/ (root)`.
6. Save - GitHub will publish your site at `https://<username>.github.io/<repo>/`.

## Local preview

Open `index.html` in a browser, or run a simple local server:

```bash
# Python
python -m http.server 8000

# Then open http://localhost:8000
```
