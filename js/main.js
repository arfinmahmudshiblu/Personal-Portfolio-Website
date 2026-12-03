/**
 * ============================================================================
 * StatNova Portfolio — Main Application Controller (js/main.js)
 * ============================================================================
 */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // --------------------------------------------------------------------------
  // 1. Privacy-Friendly Local Analytics (No PII, Session-Only Aggregate Counts)
  // --------------------------------------------------------------------------
  window.StatNovaAnalytics = {
    track(eventName, detail = "") {
      try {
        const key = "statnova_events";
        const store = JSON.parse(sessionStorage.getItem(key) || "{}");
        const entry = detail ? `${eventName}:${detail}` : eventName;
        store[entry] = (store[entry] || 0) + 1;
        sessionStorage.setItem(key, JSON.stringify(store));
      } catch (_) {
        // Ignore storage restrictions
      }
    }
  };

  // --------------------------------------------------------------------------
  // 2. Accessible Modal Manager (Focus Trap + Escape + Focus Restoration)
  // --------------------------------------------------------------------------
  const activeModalState = { modal: null, trigger: null };

  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  window.StatNovaModal = {
    open(modalEl, triggerEl) {
      if (!modalEl) return;
      activeModalState.modal = modalEl;
      activeModalState.trigger = triggerEl || document.activeElement;
      modalEl.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = modalEl.querySelector(".modal-close");
      closeBtn?.focus();
    },
    close() {
      const { modal, trigger } = activeModalState;
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (trigger && typeof trigger.focus === "function") {
        trigger.focus();
      }
      activeModalState.modal = null;
      activeModalState.trigger = null;
    }
  };

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => window.StatNovaModal.close());
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) window.StatNovaModal.close();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!activeModalState.modal) return;
    if (e.key === "Escape") {
      window.StatNovaModal.close();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getFocusable(activeModalState.modal);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // --------------------------------------------------------------------------
  // 3. Theme Toggle (Dark Default + localStorage Persistence)
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById("theme-toggle");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("statnova-theme", theme);
    themeBtn?.setAttribute("aria-pressed", String(theme === "light"));
    window.StatNovaCharts?.refresh();
  }

  const savedTheme = localStorage.getItem("statnova-theme") || "dark";
  applyTheme(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // --------------------------------------------------------------------------
  // 4. Sticky Navbar, Mobile Menu & Scroll-Spy
  // --------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(open) {
    navMenu?.classList.toggle("open", open);
    hamburger?.setAttribute("aria-expanded", String(open));
  }

  hamburger?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
      window.StatNovaAnalytics.track("nav_click", link.getAttribute("href") || "");
    });
  });

  window.addEventListener("scroll", () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 20);
  });

  const sections = document.querySelectorAll("main section[id]");
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal Animations
  // --------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // --------------------------------------------------------------------------
  // 6. Hero Typing Effect & Subtle Statistical Curve Background
  // --------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typingEl = document.getElementById("typing-text");
  const roles = data.personal.typingRoles || ["Statistical Analyst"];

  if (typingEl && !prefersReducedMotion && roles.length > 1) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    setInterval(() => {
      const currentRole = roles[roleIdx];
      if (deleting) {
        charIdx--;
        typingEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      } else {
        charIdx++;
        typingEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx >= currentRole.length) {
          deleting = true;
        }
      }
    }, 115);
  }

  function initHeroCanvas() {
    const canvas = document.getElementById("hero-bg-canvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");

    function draw(phase) {
      const w = (canvas.width = canvas.offsetWidth);
      const h = (canvas.height = canvas.offsetHeight);
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const normX = (x / w - 0.5) * 5;
        const gaussian = Math.exp(-0.5 * normX * normX);
        const y = h * 0.78 - gaussian * (h * 0.34) + Math.sin(x * 0.015 + phase) * 8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    let phase = 0;
    function loop() {
      phase += 0.015;
      draw(phase);
      requestAnimationFrame(loop);
    }
    loop();
  }
  initHeroCanvas();

  // --------------------------------------------------------------------------
  // 7. Populate Centralized Sections from window.PORTFOLIO_DATA
  // --------------------------------------------------------------------------
  function populatePersonal() {
    const p = data.personal;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-intro").textContent = p.intro;
    const img = document.getElementById("hero-profile-img");
    if (img) {
      img.src = p.profileImage;
      img.alt = p.profileAlt;
    }

    const navResume = document.getElementById("nav-resume-btn");
    const dlResume = document.getElementById("download-resume-btn");
    const viewResume = document.getElementById("view-resume-btn");
    const resumeNote = document.getElementById("resume-status-note");
    if (p.resumePath) {
      if (navResume) navResume.href = p.resumePath;
      if (dlResume) dlResume.href = p.resumePath;
    } else {
      navResume?.classList.add("hidden");
      dlResume?.classList.add("hidden");
      viewResume?.classList.add("hidden");
      if (resumeNote) {
        resumeNote.textContent = "Resume not configured yet. Add your PDF path in js/data.js.";
      }
    }

    document.getElementById("resume-summary").textContent = p.resumeSummary;
    document.getElementById("footer-identity").textContent = `${p.name} — ${p.headline}`;
    document.getElementById("footer-copyright-name").textContent = p.name;
    document.getElementById("current-year").textContent = new Date().getFullYear();

    const socialHTML = (data.socials || [])
      .map(
        (s) => `
        <a href="${s.url}" class="social-pill" target="${s.url.startsWith("mailto:") ? "_self" : "_blank"}" rel="noopener noreferrer">
          <i data-lucide="${s.icon}" aria-hidden="true"></i>
          <span>${s.label}</span>
        </a>`
      )
      .join("");
    document.getElementById("hero-socials").innerHTML = socialHTML;
    document.getElementById("footer-socials").innerHTML = socialHTML;
  }

  function populateHighlights() {
    const el = document.getElementById("highlights-grid");
    if (!el) return;
    el.innerHTML = (data.highlights || [])
      .map(
        (h) => `
        <div class="highlight-item">
          <div class="highlight-value">${h.value}</div>
          <div class="highlight-label">${h.label}</div>
        </div>`
      )
      .join("");
  }

  function populateAbout() {
    const bioEl = document.getElementById("about-bio-container");
    const pillarsEl = document.getElementById("about-pillars-container");
    if (bioEl) {
      bioEl.innerHTML = `
        ${(data.about.paragraphs || []).map((t) => `<p>${t}</p>`).join("")}
        <a href="#contact" class="btn btn-primary">
          <i data-lucide="message-square" aria-hidden="true"></i>
          <span>Let's Connect</span>
        </a>`;
    }
    if (pillarsEl) {
      pillarsEl.innerHTML = (data.about.pillars || [])
        .map(
          (pl) => `
          <article class="card pillar-card">
            <i data-lucide="${pl.icon}" aria-hidden="true"></i>
            <h3>${pl.title}</h3>
            <p>${pl.description}</p>
          </article>`
        )
        .join("");
    }
  }

  function populateEducation() {
    const el = document.getElementById("education-timeline");
    if (!el) return;
    el.innerHTML = (data.education || [])
      .map(
        (edu) => `
        <article class="card timeline-item">
          <div class="timeline-head">
            <h3 class="timeline-title">${edu.degree}</h3>
            <span class="tag">${edu.year}</span>
          </div>
          <p class="timeline-org">${edu.institution} &bull; ${edu.department}</p>
          ${edu.gpa ? `<div class="timeline-meta"><span><strong>GPA/CGPA:</strong> ${edu.gpa}</span></div>` : ""}
          ${edu.description ? `<p class="timeline-desc">${edu.description}</p>` : ""}
          ${
            edu.highlights?.length
              ? `<div class="timeline-tags">${edu.highlights.map((h) => `<span class="skill-pill">${h}</span>`).join("")}</div>`
              : ""
          }
        </article>`
      )
      .join("");
  }

  function populateSkills() {
    const el = document.getElementById("skills-grid");
    if (!el) return;
    el.innerHTML = (data.skillCategories || [])
      .map(
        (cat) => `
        <article class="card skill-category-card">
          <div class="skill-cat-head">
            <div class="skill-cat-icon"><i data-lucide="${cat.icon}" aria-hidden="true"></i></div>
            <h3>${cat.title}</h3>
          </div>
          <div class="skill-list">
            ${(cat.skills || []).map((s) => `<span class="skill-pill">${s}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function populateInterests() {
    const el = document.getElementById("interests-grid");
    if (!el) return;
    el.innerHTML = (data.researchInterests || [])
      .map(
        (item) => `
        <article class="card interest-card">
          <i data-lucide="${item.icon}" aria-hidden="true"></i>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>`
      )
      .join("");
  }

  function populateOptionalSections() {
    // Publications
    const pubSec = document.getElementById("publications");
    const pubGrid = document.getElementById("publications-grid");
    if (!data.publications?.length) {
      pubSec?.setAttribute("data-empty", "true");
    } else if (pubGrid) {
      pubSec?.removeAttribute("data-empty");
      pubGrid.innerHTML = data.publications
        .map(
          (pub) => `
          <article class="card generic-card">
            <span class="tag">${pub.status || "Research"}</span>
            <h3>${pub.title}</h3>
            <p style="color:var(--text-secondary);font-size:0.9rem;">${pub.abstract || ""}</p>
            ${pub.link ? `<a href="${pub.link}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">Read Paper</a>` : ""}
          </article>`
        )
        .join("");
    }

    // Experience
    const expSec = document.getElementById("experience");
    const expEl = document.getElementById("experience-timeline");
    if (!data.experience?.length) {
      expSec?.setAttribute("data-empty", "true");
    } else if (expEl) {
      expSec?.removeAttribute("data-empty");
      expEl.innerHTML = data.experience
        .map(
          (exp) => `
          <article class="card timeline-item">
            <div class="timeline-head">
              <h3 class="timeline-title">${exp.role}</h3>
              <span class="tag">${exp.duration}</span>
            </div>
            <p class="timeline-org">${exp.organization}</p>
            <p class="timeline-desc">${exp.description}</p>
          </article>`
        )
        .join("");
    }

    // Certifications
    const certSec = document.getElementById("certifications");
    const certGrid = document.getElementById("certifications-grid");
    if (!data.certifications?.length) {
      certSec?.setAttribute("data-empty", "true");
    } else if (certGrid) {
      certSec?.removeAttribute("data-empty");
      certGrid.innerHTML = data.certifications
        .map(
          (c, i) => `
          <article class="card generic-card">
            <span class="tag">${c.date || "Certified"}</span>
            <h3>${c.title}</h3>
            <p style="color:var(--text-secondary);font-size:0.9rem;">${c.issuer}</p>
            <div class="project-actions">
              <button type="button" class="btn btn-sm btn-primary cert-preview-btn" data-cert-idx="${i}">Preview</button>
              ${c.verifyUrl ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">Verify</a>` : ""}
            </div>
          </article>`
        )
        .join("");

      certGrid.querySelectorAll(".cert-preview-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cert = data.certifications[Number(btn.dataset.certIdx)];
          const modal = document.getElementById("certificate-modal");
          document.getElementById("modal-cert-title").textContent = cert.title;
          document.getElementById("modal-cert-body").innerHTML = `
            <p><strong>Issuer:</strong> ${cert.issuer}</p>
            <p><strong>Date:</strong> ${cert.date || "N/A"}</p>
            ${cert.credentialId ? `<p><strong>Credential ID:</strong> ${cert.credentialId}</p>` : ""}
            ${cert.image ? `<img src="${cert.image}" alt="${cert.title}" style="margin-top:1rem;border-radius:10px;" />` : ""}
          `;
          window.StatNovaModal.open(modal, btn);
        });
      });
    }

    // Testimonials
    const testSec = document.getElementById("testimonials");
    const testGrid = document.getElementById("testimonials-grid");
    if (!data.testimonials?.length) {
      testSec?.setAttribute("data-empty", "true");
    } else if (testGrid) {
      testSec?.removeAttribute("data-empty");
      testGrid.innerHTML = data.testimonials
        .map(
          (t) => `
          <article class="card generic-card">
            <p style="color:var(--text-secondary);">"${t.quote}"</p>
            <div><strong>${t.name}</strong><br><span style="font-size:0.85rem;color:var(--text-muted);">${t.role}</span></div>
          </article>`
        )
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // 8. GitHub Showcase (Configured Repos + Optional Live API with Cache)
  // --------------------------------------------------------------------------
  async function initGitHub() {
    const statusBar = document.getElementById("github-status-bar");
    const grid = document.getElementById("github-repos-grid");
    if (!statusBar || !grid) return;

    const { username, profileUrl, featuredRepos } = data.github || {};

    function renderRepos(repos, sourceLabel) {
      statusBar.innerHTML = `
        <span>${sourceLabel}</span>
        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
          <i data-lucide="github" aria-hidden="true"></i>
          <span>Visit GitHub Profile</span>
        </a>`;

      grid.innerHTML = (repos || [])
        .map(
          (r) => `
          <article class="card repo-card">
            <h3>${r.name}</h3>
            <p style="color:var(--text-secondary);font-size:0.9rem;">${r.description || "No description provided."}</p>
            <div class="repo-footer">
              <span class="tag">${r.language || "Analytics"}</span>
              <a href="${r.html_url || r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">Repository</a>
            </div>
          </article>`
        )
        .join("");

      if (window.lucide) window.lucide.createIcons();
    }

    if (!username) {
      renderRepos(featuredRepos, "Showing manually configured repositories (add your GitHub username in js/data.js for live sync).");
      return;
    }

    const cacheKey = `statnova_gh_${username}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        renderRepos(JSON.parse(cached), `Live GitHub repositories for @${username} (cached).`);
        return;
      }
      statusBar.textContent = `Loading public repositories for @${username}...`;
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`);
      if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
      const repos = await res.json();
      sessionStorage.setItem(cacheKey, JSON.stringify(repos));
      renderRepos(repos, `Live public repositories for @${username}.`);
    } catch (_) {
      renderRepos(featuredRepos, "Live GitHub API unavailable or rate-limited; displaying configured repositories.");
    }
  }

  // --------------------------------------------------------------------------
  // 9. Blog & Knowledge Sharing
  // --------------------------------------------------------------------------
  let blogCat = "All";
  let blogQuery = "";

  function initBlog() {
    const filtersEl = document.getElementById("blog-filters");
    const gridEl = document.getElementById("blog-grid");
    const searchEl = document.getElementById("blog-search");
    const emptyEl = document.getElementById("blog-empty");
    if (!filtersEl || !gridEl) return;

    const posts = data.blogPosts || [];
    const cats = ["All", ...new Set(posts.map((p) => p.category))];

    function renderFilters() {
      filtersEl.innerHTML = cats
        .map(
          (c) => `
          <button type="button" class="filter-pill ${c === blogCat ? "active" : ""}" role="tab" aria-selected="${c === blogCat}" data-blog-cat="${c}">${c}</button>`
        )
        .join("");

      filtersEl.querySelectorAll("[data-blog-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          blogCat = btn.dataset.blogCat;
          renderFilters();
          renderPosts();
        });
      });
    }

    function renderPosts() {
      const filtered = posts.filter((p) => {
        const catOk = blogCat === "All" || p.category === blogCat;
        if (!catOk) return false;
        if (!blogQuery) return true;
        const hay = `${p.title} ${p.excerpt} ${(p.tags || []).join(" ")}`.toLowerCase();
        return hay.includes(blogQuery.toLowerCase());
      });

      if (!filtered.length) {
        gridEl.innerHTML = "";
        emptyEl?.classList.remove("hidden");
        return;
      }

      emptyEl?.classList.add("hidden");
      gridEl.innerHTML = filtered
        .map(
          (p) => `
          <article class="card blog-card">
            <div class="project-meta-row">
              <span class="tag">${p.category}</span>
              <span style="font-size:0.82rem;color:var(--text-muted);">${p.readingTime}</span>
            </div>
            <h3>${p.title}</h3>
            <p style="color:var(--text-secondary);font-size:0.9rem;">${p.excerpt}</p>
            <div class="blog-meta">
              <span>${p.date}</span>
              <button type="button" class="btn btn-sm btn-outline read-article-btn" data-article-id="${p.id}">Read Note</button>
            </div>
          </article>`
        )
        .join("");

      gridEl.querySelectorAll(".read-article-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const post = posts.find((item) => item.id === btn.dataset.articleId);
          if (!post) return;
          document.getElementById("modal-blog-category").textContent = `${post.category} • ${post.readingTime}`;
          document.getElementById("modal-blog-title").textContent = post.title;
          document.getElementById("modal-blog-body").innerHTML = `
            <p style="color:var(--text-muted);margin-bottom:1rem;">${post.date} &bull; ${(post.tags || []).join(", ")}</p>
            ${(post.content || []).map((para) => `<p style="color:var(--text-secondary);margin-bottom:1rem;">${para}</p>`).join("")}
          `;
          window.StatNovaModal.open(document.getElementById("blog-modal"), btn);
          window.StatNovaAnalytics.track("blog_read", post.id);
        });
      });
    }

    searchEl?.addEventListener("input", (e) => {
      blogQuery = e.target.value.trim();
      renderPosts();
    });

    renderFilters();
    renderPosts();
  }

  // --------------------------------------------------------------------------
  // 10. Resume Preview Modal & Contact Info / Form Validation
  // --------------------------------------------------------------------------
  document.getElementById("view-resume-btn")?.addEventListener("click", (e) => {
    const modal = document.getElementById("resume-modal");
    const body = document.getElementById("modal-resume-body");
    const path = data.personal.resumePath;
    body.innerHTML = `
      <iframe src="${path}" title="Resume PDF Preview" style="width:100%;height:60vh;border:1px solid var(--border-color);border-radius:10px;background:#fff;"></iframe>
    `;
    window.StatNovaModal.open(modal, e.currentTarget);
    window.StatNovaAnalytics.track("resume_preview");
  });

  function populateContactInfo() {
    const el = document.getElementById("contact-info-card");
    if (!el) return;
    const p = data.personal;
    el.innerHTML = `
      <h3 style="font-family:var(--font-heading);margin-bottom:1rem;">Direct Channels</h3>
      <div class="contact-item">
        <i data-lucide="mail" aria-hidden="true"></i>
        <div><strong>Email</strong><br><a href="mailto:${p.email}">${p.email}</a></div>
      </div>
      <div class="contact-item">
        <i data-lucide="map-pin" aria-hidden="true"></i>
        <div><strong>Location</strong><br><span>${p.location}</span></div>
      </div>
      ${(data.socials || [])
        .filter((s) => s.label !== "Email")
        .map(
          (s) => `
          <div class="contact-item">
            <i data-lucide="${s.icon}" aria-hidden="true"></i>
            <div><strong>${s.label}</strong><br><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.url}</a></div>
          </div>`
        )
        .join("")}
    `;
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!form || !feedback || !submitBtn) return;

    function setFeedback(type, msg) {
      feedback.className = `form-feedback visible ${type}`;
      feedback.textContent = msg;
    }

    function validate() {
      let valid = true;
      const name = document.getElementById("contact-name");
      const email = document.getElementById("contact-email");
      const subject = document.getElementById("contact-subject");
      const message = document.getElementById("contact-message");

      const errs = {
        name: name.value.trim().length >= 2 ? "" : "Please enter your full name.",
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Please enter a valid email address.",
        subject: subject.value.trim().length >= 3 ? "" : "Please enter a subject.",
        message: message.value.trim().length >= 10 ? "" : "Please enter a message (at least 10 characters)."
      };

      Object.entries(errs).forEach(([field, msg]) => {
        const errEl = document.getElementById(`error-${field}`);
        if (errEl) errEl.textContent = msg;
        if (msg) valid = false;
      });

      return valid;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (document.getElementById("bot-field")?.value) return;
      if (!validate()) {
        setFeedback("error", "Please fix the highlighted fields before submitting.");
        return;
      }

      const cfg = data.contact || {};
      if (cfg.provider === "formspree" && !cfg.formspreeEndpoint) {
        setFeedback(
          "warning",
          "Contact form endpoint is not configured yet. Add your Formspree URL in js/data.js (or deploy to Netlify with Netlify Forms enabled) to receive messages."
        );
        return;
      }

      submitBtn.disabled = true;
      setFeedback("warning", "Sending message...");

      try {
        const formData = new FormData(form);
        const endpoint = cfg.provider === "netlify" ? "/" : cfg.formspreeEndpoint;
        const res = await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });

        if (!res.ok) throw new Error("Submission failed");
        form.reset();
        setFeedback("success", "Thank you! Your message has been delivered successfully.");
      } catch (_) {
        setFeedback("error", "Unable to send your message right now. Please reach out directly via email.");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  // Initialize Everything
  populatePersonal();
  populateHighlights();
  populateAbout();
  populateEducation();
  populateSkills();
  populateInterests();
  populateOptionalSections();
  populateContactInfo();
  initGitHub();
  initBlog();
  initContactForm();

  if (window.lucide) {
    window.lucide.createIcons();
  }
})();
