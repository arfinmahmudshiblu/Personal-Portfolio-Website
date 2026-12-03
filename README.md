# StatNova-Statistical-Data-Science-Portfolio


Clone Repository
git clone https://github.com/arfinmahmudshiblu/Personal-Portfolio-Website.git


```bash
conda create -n webapp python=3.12 -y
```
```bash
conda activate webapp
```

# Install Dependencies

```bash
pip install -r requirements.txt
```

**Tagline:** *Turning Data Into Meaningful Insights*  
**Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+), Chart.js, Lucide Icons, Google Fonts

A lightweight, zero-build, WCAG 2.2 AA–conscious personal portfolio designed for a **Statistical Analyst, Data Analyst, and Data Science & Machine Learning Enthusiast**.

---

## Project Structure

```text
.
├── index.html
├── 404.html
├── manifest.json
├── robots.txt
├── sitemap.xml
├── .gitignore
├── README.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── data.js          # Centralized content & configuration
│   ├── projects.js      # Project filtering, search & 10-part Case Study modal
│   ├── charts.js        # Chart.js + HTML5 Canvas statistical visualizations
│   └── main.js          # Theme, nav, typing, GitHub API, blog, CV & contact form
└── assets/
    ├── cv/              # Place resume.pdf here
    ├── icons/           # favicon.svg
    ├── images/          # profile photo and placeholder SVG
    └── projects/        # Project SVG thumbnails
```

---

## Customization Guide

### 1. Personal Details, Education, Skills & Socials
Open `js/data.js` and edit `window.PORTFOLIO_DATA`:
- Update `personal.name`, `personal.email`, `personal.location`, and `socials`.
- Update `education` with your real degree, university, passing year, and optional GPA.
- Add verified entries to `publications`, `experience`, `certifications`, or `testimonials` (empty arrays `[]` automatically hide their sections).

### 2. Replace Profile Photo & Resume PDF
- Save your photo in `assets/images/` (e.g. `assets/images/profile.jpg`) and update `personal.profileImage` in `js/data.js`.
- Save your PDF CV as `assets/cv/resume.pdf` (or update `personal.resumePath` in `js/data.js`).

### 3. Add Projects or Blog Articles
- Append new objects to `projects` or `blogPosts` in `js/data.js` following the existing schema.

### 4. Configure GitHub Live Sync (Optional)
- Set `github.username` in `js/data.js` to your GitHub username. Public repositories are cached in `sessionStorage` with graceful fallback if rate-limited.

### 5. Configure Contact Form
- **Formspree:** Set `contact.provider: "formspree"` and paste your Formspree endpoint URL in `contact.formspreeEndpoint` in `js/data.js`.
- **Netlify Forms:** Deploy to Netlify and set `contact.provider: "netlify"` in `js/data.js`.

### 6. Update Canonical & Sitemap URLs
- Replace `https://example.com/` in `index.html`, `sitemap.xml`, and `robots.txt` with your live URL.

---

## Local Preview & Deployment

### Local Preview
Open with VS Code **Live Server** or run:
```bash
npx serve .
```

### Deploy to GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages**, select your branch (`main`) and root folder (`/`).
3. Save — all asset paths are relative, so subdirectory URLs (`https://username.github.io/repo/`) work out of the box.

### Deploy to Netlify
1. Drag and drop this folder into Netlify Drop, or connect your GitHub repository.
2. No build command is required; publish directory is `.` (root).

