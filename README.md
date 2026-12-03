# Pulse Promotions SA Website

Simple one-page static website for Pulse Promotions SA, ready for GitHub Pages.

## Files

- `index.html` - Main site content and structure
- `styles.css` - Styling (responsive, warm plum and clay theme)
- `prices.js` - **All prices for the instant estimate calculator** (edit this file to change rates)
- `script.js` - Mobile menu, gallery, footer year, and instant estimate calculator

## Update prices

Open `prices.js` and change the numbers. The instant estimate section reads rates from that file, so no other code needs to change.

- `ratePerHour` is the client price per staff member, per hour.
- `vatPercent`, `minimumHours`, `bookingFee`, and `weekendUpliftPercent` control how the estimate is calculated.
- Set `active: false` on a role to remove it from the calculator.
- Rates in the file are example starting values - review and replace them with your own before publishing.

## How the quote requests work

- **Instant estimate** - Clients build a team, see a live price, then add their contact and event details in the same section. The "Send My Quote Request" button submits the whole quote request with the estimate and team breakdown attached. There is no second form to fill in.
- **Custom and tailored quotes** - The contact section is the flexible option for mixed teams, unusual hours, multi-day events, or briefs that do not fit the rate card. Only the contact details are required there.
- Both forms post to FormSubmit (see below).

## Before publishing

Update these placeholders in `index.html`:

1. **Instagram link/handle** - Search for `pulsepromotionssa` and confirm the exact Instagram URL/handle.
2. **Quote forms (FormSubmit)** - Both the instant estimate and custom quote forms post to `https://formsubmit.co/pulsepromotionssa@gmail.com`. On the first live submission, FormSubmit sends an activation email to that address. Click the activation link once, and submissions will be delivered to the inbox. The email address can be changed in each form's `action` attribute.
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
