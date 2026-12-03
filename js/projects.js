/**
 * ============================================================================
 * StatNova Portfolio — Projects Gallery, Filtering, Search & Case Study Modal
 * ============================================================================
 */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const filtersEl = document.getElementById("project-filters");
  const gridEl = document.getElementById("projects-grid");
  const searchEl = document.getElementById("project-search");
  const emptyEl = document.getElementById("projects-empty");

  const categories = [
    "All Projects",
    "Statistical Analysis",
    "SQL Analysis",
    "Exploratory Data Analysis",
    "Data Visualization",
    "Machine Learning"
  ];

  let activeCategory = "All Projects";
  let searchQuery = "";

  function renderFilterPills() {
    if (!filtersEl) return;
    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeCategory ? "active" : ""}"
          role="tab"
          aria-selected="${cat === activeCategory}"
          data-category="${cat}"
        >${cat}</button>`
      )
      .join("");

    filtersEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderFilterPills();
        renderProjects();
      });
    });
  }

  function matchesFilter(project) {
    const catMatch =
      activeCategory === "All Projects" || project.category === activeCategory;
    if (!catMatch) return false;
    if (!searchQuery) return true;

    const q = searchQuery.toLowerCase();
    const haystack = [
      project.title,
      project.category,
      project.shortDescription,
      ...(project.tools || []),
      ...(project.methods || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  }

  function renderProjects() {
    if (!gridEl) return;
    const filtered = (data.projects || []).filter(matchesFilter);

    if (filtered.length === 0) {
      gridEl.innerHTML = "";
      emptyEl?.classList.remove("hidden");
      return;
    }

    emptyEl?.classList.add("hidden");
    gridEl.innerHTML = filtered
      .map(
        (p) => `
        <article class="card project-card">
          <img
            src="${p.thumbnail}"
            alt="${p.title} visual preview"
            class="project-thumb"
            loading="lazy"
            width="640"
            height="360"
          />
          <div class="project-body">
            <div class="project-meta-row">
              <span class="tag">${p.category}</span>
              <span class="tag tag-purple">${p.datasetProvenance || "Case Study"}</span>
            </div>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-desc">${p.shortDescription}</p>
            <div class="project-tags">
              ${(p.tools || []).map((t) => `<span class="skill-pill">${t}</span>`).join("")}
            </div>
            <div class="project-actions">
              <button type="button" class="btn btn-sm btn-primary view-case-btn" data-project-id="${p.id}">
                <i data-lucide="file-search" aria-hidden="true"></i>
                <span>View Case Study</span>
              </button>
              ${
                p.githubUrl
                  ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
                      <i data-lucide="github" aria-hidden="true"></i>
                      <span>GitHub</span>
                    </a>`
                  : ""
              }
              ${
                p.demoUrl
                  ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">
                      <i data-lucide="external-link" aria-hidden="true"></i>
                      <span>Live Demo</span>
                    </a>`
                  : ""
              }
            </div>
          </div>
        </article>`
      )
      .join("");

    gridEl.querySelectorAll(".view-case-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId, btn));
    });

    if (window.lucide) window.lucide.createIcons();
  }

  function openProjectModal(projectId, triggerEl) {
    const project = (data.projects || []).find((p) => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById("project-modal");
    const titleEl = document.getElementById("modal-project-title");
    const catEl = document.getElementById("modal-project-category");
    const bodyEl = document.getElementById("modal-project-body");
    if (!modal || !titleEl || !catEl || !bodyEl) return;

    titleEl.textContent = project.title;
    catEl.textContent = `${project.category} • ${project.datasetProvenance || "Project"}`;

    const cs = project.caseStudy || {};
    const stat = cs.statisticalMethodology;

    bodyEl.innerHTML = `
      <div class="case-section">
        <h3>1. Business / Research Context</h3>
        <p>${cs.context || project.shortDescription}</p>
      </div>
      <div class="case-section">
        <h3>2. Problem Statement</h3>
        <p>${cs.problemStatement || "Not specified."}</p>
      </div>
      ${
        cs.objectives?.length
          ? `<div class="case-section">
              <h3>3. Research Questions &amp; Objectives</h3>
              <ul>${cs.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
            </div>`
          : ""
      }
      <div class="case-section">
        <h3>4. Dataset Source &amp; Description</h3>
        <p>${cs.datasetInfo || "See repository README."}</p>
      </div>
      <div class="case-section">
        <h3>5. Data Cleaning &amp; Preprocessing</h3>
        <p>${cs.cleaning || "Standard preprocessing applied."}</p>
      </div>
      <div class="case-section">
        <h3>6. Exploratory Data Analysis</h3>
        <p>${cs.eda || "Univariate and bivariate exploration performed."}</p>
      </div>
      ${
        stat
          ? `<div class="case-section">
              <h3>7. Statistical Methodology</h3>
              <div class="stat-box">
                <p><strong>Null Hypothesis:</strong> ${stat.nullHypothesis}</p>
                <p><strong>Alternative Hypothesis:</strong> ${stat.altHypothesis}</p>
                <p><strong>Significance Level (&alpha;):</strong> ${stat.alpha}</p>
                <p><strong>Assumptions Checked:</strong> ${stat.assumptions}</p>
                <p><strong>Test Results &amp; Effect Size:</strong> ${stat.testResults}</p>
              </div>
            </div>`
          : ""
      }
      <div class="case-section">
        <h3>${stat ? "8" : "7"}. Results &amp; Interpretation</h3>
        <p>${cs.results || "Refer to repository notebook."}</p>
      </div>
      <div class="case-section">
        <h3>${stat ? "9" : "8"}. Limitations &amp; Assumptions</h3>
        <p>${cs.limitations || "Documented in notebook."}</p>
      </div>
      <div class="case-section">
        <h3>${stat ? "10" : "9"}. Conclusion &amp; Reproducibility</h3>
        <p>${cs.conclusion || ""}</p>
        <p style="margin-top:0.5rem;"><strong>Environment &amp; Reproduction:</strong> ${cs.reproducibility || "See GitHub README."}</p>
      </div>
      <div class="case-section">
        <h3>Analytical Techniques &amp; Tools</h3>
        <div class="project-tags">
          ${[...(project.methods || []), ...(project.tools || [])]
            .map((item) => `<span class="skill-pill">${item}</span>`)
            .join("")}
        </div>
      </div>
      <div class="project-actions">
        ${
          project.githubUrl
            ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                <i data-lucide="github" aria-hidden="true"></i>
                <span>Open GitHub Repository</span>
              </a>`
            : ""
        }
      </div>
    `;

    if (window.StatNovaModal) {
      window.StatNovaModal.open(modal, triggerEl);
    } else {
      modal.hidden = false;
    }
    if (window.lucide) window.lucide.createIcons();
    window.StatNovaAnalytics?.track("project_view", project.id);
  }

  searchEl?.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderProjects();
  });

  renderFilterPills();
  renderProjects();
})();
