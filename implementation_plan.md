Implementation Plan: StatNova Personal Portfolio Website
Goal Description

Design and build StatNova ("Turning Data Into Meaningful Insights"), a modern, responsive, accessible, and maintainable personal portfolio website for a Statistical Analyst, Data Analyst, and Data Science Professional.

The site will be built using HTML5, CSS3, and Vanilla JavaScript (ES6+) with Chart.js, Lucide Icons, and Google Fonts (Inter, Plus Jakarta Sans, Poppins), deployed directly from the workspace root (d:\Web Development Course\Class_07\) for zero-build hosting on GitHub Pages or Netlify.

User Review Required

IMPORTANT

Zero-Fabrication & Placeholder Policy

All personal details (Name, Location, Email, LinkedIn, GitHub, Profile Photo, Resume PDF, Education/GPA) use clearly marked editable placeholders in js/data.js so no credentials or metrics are fabricated.
Optional sections (Research & Publications, Professional Experience, Certifications & Achievements, Recommendations & Testimonials) are configured as empty arrays by default and automatically hide until you add verified entries in js/data.js.
The 3 initial projects (Student Performance Statistical Analysis, Zepto E-commerce SQL Data Analysis, Titanic Dataset Exploratory Data Analysis) showcase the exact analytical workflows and methods without inventing fake statistical results or business KPIs.
The Interactive Data Visualization Showcase explicitly labels demonstration charts as Illustrative Demonstration Datasets.

NOTE

Contact Form Backend Static HTML/CSS/JS cannot send emails directly. The contact form is wired for both Formspree (via fetch POST configured in js/data.js) and Netlify Forms (data-netlify="true"). If left with the placeholder endpoint, submitting shows a helpful setup notice instead of faking a successful send.

Architecture Overview
Proposed Changes
1. Root & SEO / PWA Files
[NEW] index.html
Semantic HTML5 structure with SEO meta tags, Open Graph metadata, JSON-LD Person schema markup, canonical URL placeholder, Google Fonts, Lucide Icons CDN, and Chart.js CDN.
Sticky responsive navbar with StatNova logo, section links, Download Resume CTA, Dark/Light Mode toggle, and accessible mobile drawer.
Complete sections:
Home / Hero: Introduction, editable name/headline, typing animation (Statistical Analyst, Data Analyst, Data Science, Research Enthusiast), 3 CTAs, social links, editable profile frame with subtle animated statistical curve/data-point canvas.
About Me: Two-column layout highlighting statistical foundation, analytical mindset, research orientation, and "Let's Connect" CTA.
Educational Qualification: Timeline layout driven by data.js (with clearly marked editable fields).
Technical Skills & Expertise: 6 structured categories (Statistical Analysis, Programming & Data Analysis, Data Visualization, Machine Learning, Deep Learning & AI, Tools & Technologies) with editable proficiency indicators (omitted unless specified).
Featured Projects: Category filter tabs, search bar, responsive project cards, and a 10-section Project Case Study Modal.
Interactive Data Visualization Showcase: Responsive grid featuring Bar Chart, Line/Time Series Chart, Histogram / Normal Distribution Curve, Scatter/Regression Plot, Box Plot (custom Canvas), Correlation Heatmap (custom Canvas), and ROC/Model Comparison demo—each with axis labels, legends, tooltips, and clear "Illustrative Dataset" badges.
Research & Professional Interests: 8 analytical/research focus cards with icons and context.
Research & Publications (auto-hides when empty).
Professional Experience & Journey (auto-hides when empty).
Certifications & Achievements (auto-hides when empty, includes Certificate Preview Modal).
GitHub & Coding Activity: Configurable repository showcase + optional live GitHub API fetch (never fabricating star/commit counts).
Blog & Knowledge Sharing: Searchable, tag-filterable articles with reading time and an Article Reader Modal.
Resume / CV Section: Professional summary, View Resume modal/preview, and Download PDF CV button.
Recommendations & Testimonials (auto-hides when empty).
Contact Section: Headline "Let's Connect and Turn Data into Meaningful Insights.", contact cards, and accessible validated contact form.
Footer: Brand identity, quick links, social links, dynamic copyright year, and Back-to-Top button.
[NEW] 404.html
Branded StatNova 404 error page with Dark/Light mode support and a direct link back to index.html.
[NEW] manifest.json
PWA web app manifest with StatNova name, theme colors (#080E1C, #3B82F6), and SVG icon references.
[NEW] sitemap.xml & robots.txt
Standard search-engine indexing files with editable canonical domain placeholder.
[NEW] .gitignore & README.md
Complete documentation covering local preview, customizing js/data.js, replacing the profile photo and assets/cv/resume.pdf, adding projects/blog posts, configuring Formspree/Netlify Forms, and deploying to GitHub Pages or Netlify.
2. Styling & Responsive Design
[NEW] css/style.css
CSS custom properties for Dark Mode (default):
--bg-primary: #080E1C, --bg-secondary: #101A2E, --bg-card: #14213A
--accent-primary: #3B82F6, --accent-secondary: #38BDF8, --accent-purple: #8B5CF6
--text-primary: #F8FAFC, --text-secondary: #A7B4C8, --border-color: rgba(255,255,255,0.09)
Light Mode ([data-theme="light"]) with crisp white/slate surfaces, deep navy text, and high-contrast blue accents.
Glassmorphism navbar, card hover states, timeline styles, modal overlays, form validation states, prefers-reduced-motion support, and keyboard :focus-visible rings.
[NEW] css/responsive.css
Mobile-first breakpoints for 480px, 768px, 1024px, 1200px, and 1440px+, ensuring zero horizontal overflow, touch-friendly controls, and responsive charts.
3. JavaScript Modules
[NEW] js/data.js
Single source of truth for all site content, clearly commented for easy editing without touching HTML.
[NEW] js/projects.js
Renders project cards, handles category filtering + live text search, and populates the 10-section Project Case Study Modal with keyboard escape and focus trapping.
[NEW] js/charts.js
Renders interactive Chart.js visualizations (Bar, Line/Time Series, Histogram/Normal Curve, Scatter/Regression, Model Comparison) plus custom HTML5 Canvas statistical plots (Box Plot & Correlation Heatmap) that dynamically adapt colors when toggling Dark/Light mode.
[NEW] js/main.js
Theme toggle (localStorage persistence), sticky navbar blur, active section scroll-spy, mobile drawer, hero typing animation, subtle hero statistical canvas animation, Intersection Observer scroll reveals, dynamic section rendering (Education, Skills, Research, Experience, Certifications, GitHub, Blog + Article Modal, Testimonials), Resume modal/download check, Contact form validation + Formspree/Netlify submission, privacy-friendly local event counter hook, and Back-to-Top button.
4. Assets
[NEW] assets/images/profile-placeholder.svg, assets/icons/favicon.svg, assets/projects/*.svg, assets/cv/README.txt
Clean, custom-designed SVG graphics for the StatNova favicon, editable profile frame placeholder, and project thumbnails so all images load reliably out-of-the-box with zero broken links.
Verification Plan
Automated / Static Checks
Verify all relative file references in index.html, 404.html, manifest.json, and js/data.js match created files.
Review HTML/CSS/JS syntax and ensure no external broken links or console-error-prone undefined references exist.
Manual Verification

Since this is a zero-build static site, after generation you can open index.html via a local static server (e.g., VS Code Live Server or npx serve .) and verify:

Dark/Light mode toggle persists across reload and updates Chart.js/Canvas chart themes.
Sticky navbar, active link highlighting, smooth scrolling, and mobile hamburger menu work cleanly.
Project category filters, search input, and 10-section Case Study modal open/close with keyboard (Esc) and click.
Blog search/tags and Article Reader modal work.
Empty optional sections (Publications, Experience, Certifications, Testimonials) remain hidden until entries are added to js/data.js.
Contact form validates required fields and email format, and reports configuration status clearly.
Responsive layout renders cleanly across 375px, 768px, 1024px, and 1440px without horizontal overflow.

# Additional Requirements & Quality Standards

## 1. Professional Branding Consistency

Maintain a consistent professional identity throughout the website.

Primary professional identity:
**Statistical Analyst | Data Analyst | Data Science & Machine Learning Enthusiast**

Use dynamic and meaningful hero headlines that highlight statistical thinking, analytical skills, and data-driven problem solving.

Maintain consistent terminology, tone, typography, and visual branding across all pages and sections.

## 2. Enhanced Project Case Studies

Expand project documentation to include:

- Business or Research Context.
- Problem Statement.
- Research Questions and Objectives.
- Dataset Source and Data Dictionary.
- Data Cleaning and Preprocessing.
- Exploratory Data Analysis.
- Statistical Methodology.
- Machine Learning Methodology (where applicable).
- Results and Interpretation.
- Limitations and Assumptions.
- Conclusion and Future Improvements.
- GitHub Repository and Documentation Links.

For statistical projects, support:
- Null and Alternative Hypotheses.
- Significance Level.
- P-values.
- Confidence Intervals.
- Effect Sizes.
- Statistical Model Assumptions.
- Practical Interpretation.

Never fabricate statistical findings, research conclusions, or model performance metrics.

## 3. Project Reproducibility

Where available, support:

- Jupyter Notebook previews.
- Dataset source links.
- GitHub README documentation.
- Dependency and requirements information.
- Reproduction instructions.
- Project screenshots.
- Live dashboard demonstrations.

Clearly identify original datasets, modified datasets, synthetic datasets, and illustrative datasets.

## 4. Accessibility Standards

Target WCAG 2.2 AA accessibility standards.

Implement:
- Semantic HTML.
- Keyboard navigation.
- Screen reader-friendly labels.
- Accessible modal dialogs.
- Proper image alt attributes.
- Sufficient color contrast.
- Visible keyboard focus indicators.
- Reduced motion support.
- Accessible chart descriptions and textual data alternatives.

Ensure all essential interactions work without a mouse.

## 5. Performance & Security

Implement:

- Lazy loading for non-critical images.
- Optimized SVG and image assets.
- Deferred non-critical JavaScript.
- Efficient Chart.js rendering and cleanup.
- Graceful handling of external API failures.
- Secure external links.
- Client-side and server/provider-side form validation where supported.
- Spam protection for contact forms.
- No API keys or secret credentials in frontend JavaScript.
- Content Security Policy where practical.

Avoid unnecessary dependencies and excessive animations.

## 6. Statistical Visualization Standards

Each visualization should provide meaningful statistical context.

Support:
- Histogram bin configuration.
- Normal distribution with mean and standard deviation.
- Regression equation and R-squared.
- Box plot with median, quartiles, and outliers.
- Correlation coefficients.
- Time series trends.
- ROC curve and AUC.
- Confusion matrix.
- Precision, Recall, F1-score, and model comparison.

All illustrative datasets must be clearly labeled. Provide short explanations and accessible alternatives for every important visualization.

## 7. CMS-Ready Architecture

Maintain a centralized and structured content architecture.

The website should support future migration to:

- Markdown / MDX-based content.
- Headless CMS.
- Backend APIs.
- Database-driven content.
- Administrative content management dashboard.

Keep personal information, projects, skills, publications, and blog content separate from presentation components.

Validate content structures and handle missing optional fields gracefully.

## 8. GitHub Integration Enhancement

Enhance the GitHub section with:

- Selected repository showcase.
- Repository descriptions.
- Programming language information.
- Repository links.
- Optional GitHub API integration.
- Loading, empty, and error states.
- API rate-limit handling.
- Caching of non-sensitive public repository data.

Never fabricate repository statistics, stars, contributions, or commit activity.

## 9. Privacy-Friendly Analytics

Support optional privacy-conscious analytics integration.

Allow tracking of:
- Website visits.
- Popular project pages.
- Blog article engagement.
- Navigation interactions.

Avoid collecting unnecessary personal information and respect applicable privacy and consent requirements.

## 10. Deployment & PWA Improvements

Ensure compatibility with GitHub Pages and Netlify.

Verify:
- Relative asset paths.
- GitHub Pages project-subdirectory deployment.
- Correct canonical URL configuration.
- Custom domain support.
- 404 fallback behavior.
- Sitemap and robots.txt configuration.

If full PWA functionality is claimed, implement a service worker with appropriate caching, offline fallback, and update handling. Otherwise, treat the manifest as optional web app metadata rather than claiming complete offline support.

## 11. Contact Form Reliability

Choose one primary contact form provider during initial configuration.

Support Formspree or Netlify Forms through clearly documented configuration.

Never display a successful submission message unless the provider confirms successful delivery.

Provide:
- Loading state.
- Success state.
- Error state.
- Configuration warning.
- Spam protection.
- Accessible validation feedback.

## 12. Extended Quality Assurance

In addition to existing verification, test:

- All navigation links and external destinations.
- Empty and missing content fields.
- Broken image and resume links.
- Browser console errors.
- Chart resizing and theme switching.
- Modal keyboard navigation and focus restoration.
- GitHub API failure and rate-limit scenarios.
- Contact form success and failure scenarios.
- GitHub Pages subdirectory deployment.
- Lighthouse performance, accessibility, SEO, and best-practice audits.

Test on Chrome, Firefox, Safari, and mobile browsers where available.

## 13. Final Acceptance Criteria

The project is complete only when:

1. All planned sections render correctly.
2. All interactive features work.
3. Empty optional sections hide automatically.
4. No personal information or achievements are fabricated.
5. No broken internal asset references remain.
6. The website works on mobile, tablet, and desktop.
7. Dark and Light modes work consistently.
8. Statistical visualizations render accurately.
9. The website can be deployed without a build process.
10. Future content updates can be performed primarily through the centralized data configuration.

The final product must be professional, accessible, maintainable, performant, and ready for continuous improvement.