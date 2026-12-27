# AIML Student Personal Portfolio

A modern, minimalist, single-page personal portfolio built for an **Artificial Intelligence & Machine Learning (AIML) diploma student** using plain **HTML5**, **CSS3**, and **JavaScript (ES6)** — no build tools required.

## Folder Structure

```text
Portfolio/
├── index.html                  # Semantic HTML5 markup for all 8 sections + project modal
├── style.css                   # Blue design system (light & dark mode) + responsive layout
├── script.js                   # Neural canvas, GSAP/AOS/Typed.js, filtering, modal & validation
├── assets/
│   ├── avatar-placeholder.svg  # Replace with your own headshot image
│   └── Resume.pdf              # Replace with your exported 1-page PDF resume
└── README.md                   # Quick customization & deployment guide
```

## Quick Customization Checklist

1. Search and replace `[Your Name]`, `[Your College / Polytechnic Name]`, `[Your City, Country]`, and `your.email@example.com` across `index.html` and `script.js`.
2. Update `CONFIG.typedStrings` and the `PROJECTS` array inside `script.js` with your own taglines, case studies, metrics, GitHub links, and live demo URLs.
3. Replace `assets/avatar-placeholder.svg` with your headshot (`assets/photo.jpg`) and update the `<img>` `src` in `index.html`.
4. Replace `assets/Resume.pdf` with your actual 1-page resume PDF.
5. Adjust the blue palette variables inside `:root` and `[data-theme='dark']` in `style.css`.

## Deploy for Free

### GitHub Pages
1. Push this folder to a public GitHub repository (e.g., `portfolio`).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` → **Save**.

### Netlify
1. Log in to [Netlify](https://www.netlify.com/) and click **Add new site → Deploy manually**.
2. Drag and drop the `Portfolio/` folder directly into the upload zone.
3. To enable live inbox submissions on the contact form, add `data-netlify="true"` to `<form id="contact-form">` in `index.html` and redeploy.
