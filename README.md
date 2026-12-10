# SR INDUSTRIES — Corporate Product Catalogue & Enquiry Website

Static, 3D-animated corporate website for **SR INDUSTRIES** (*Lithium Battery Solutions & EV Power Systems — "Powering a Greener Tomorrow"*), built purely with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**.

## Key Features

- **16 Complete HTML Pages**:
  - `index.html`, `about.html`, `products.html`, `product-details.html`, `custom-solutions.html`, `quality-testing.html`, `applications.html`, `gallery.html`, `dealer-registration.html`, `contact.html`, `faq.html`, `privacy-policy.html`, `terms.html`, `shipping-policy.html`, `return-policy.html`, `warranty.html`
- **Images**: all original photos kept; generic ones carry an "SR INDUSTRIES" name strip, product posters already show the brand.
- **3D Web Experience**:
  - Interactive **Three.js** 3D hero scene (`js/three-scene.js`) with battery pack, orbiting cylindrical cells, stylized electric scooter, stylized e-rickshaw, dual energy rings, particles, mouse parallax, mobile simplification, and WebGL fallback.
  - **GSAP + ScrollTrigger** animations (`js/animations.js`) with CSS 3D card tilt and `prefers-reduced-motion` support.
- **Product Catalogue & Filtering**:
  - Central product dataset in `js/products.js` (marked as sample data until verified specs are provided) with search, category, voltage, and capacity filters.
- **Dual Enquiry System (EmailJS + WhatsApp)**:
  - Every enquiry form (`js/forms.js`) validates inputs, prevents duplicate submissions, checks honeypot anti-spam, sends automatic email via **EmailJS** (`js/email.js`), and opens **WhatsApp** (`js/whatsapp.js`) with the identical pre-filled enquiry text.
- **Central Configuration**:
  - All company contact details and EmailJS keys live in `js/config.js`.

## Before Going Live

1. Edit `js/config.js` with your official `email`, `phone`, `whatsapp` number, and EmailJS credentials (`EMAILJS_SETUP.md`).
2. Replace sample specifications in `js/products.js` with verified SR INDUSTRIES product datasheets.
3. Review and approve the 5 draft policy pages (`privacy-policy.html`, `terms.html`, `shipping-policy.html`, `return-policy.html`, `warranty.html`).
4. Update domain URLs inside `sitemap.xml` and `robots.txt` to match your live domain.

## Local Development

Run with **VS Code Live Server** (right-click `index.html` → *Open with Live Server*) or any static HTTP server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Static Hosting Deployment

This project requires **no build step** and **no backend**:

- **Hostinger**: Upload all files and folders (`index.html`, `*.html`, `css/`, `js/`, `assets/`, `sitemap.xml`, `robots.txt`) into `public_html/`.
- **Netlify**: Drag and drop the `sr-industries/` folder into Netlify Drop, or connect the repository with blank build command and publish directory `.`.
- **Vercel**: Deploy directly as a static project with no framework preset (`Output Directory: .`).
- **GitHub Pages**: Push to a repository and enable Pages from the root directory (`/`).
