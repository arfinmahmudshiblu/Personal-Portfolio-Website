/**
 * ============================================================================
 * StatNova Portfolio — Centralized Content & Configuration (js/data.js)
 * ============================================================================
 * Edit this file to update all personal information, education, skills,
 * projects, publications, experience, certifications, blog posts, and contact
 * settings without modifying index.html.
 *
 * ZERO-FABRICATION POLICY:
 * - Replace bracketed placeholders (e.g., "[YOUR FULL NAME]") with your real info.
 * - Leave optional arrays ([]) empty if you do not have verified entries yet;
 *   those sections will automatically hide on the website.
 */

window.PORTFOLIO_DATA = {
  brand: {
    name: "StatNova",
    tagline: "Turning Data Into Meaningful Insights"
  },

  personal: {
    name: "Arfin Mahmud Shiblu",
    eyebrow: "HELLO, I'M",
    headline: "Statistical Data Analyst | Data Analyst | Data Scientist | Machine Learning | Deep Learning | Generative AI",
    typingRoles: [
      "Statistical Analyst",
      "Data Analyst",
      "Data Science",
      "Research Enthusiast"
    ],
    intro:
      "I am passionate about Data Science, Data Analytics, and Research. I enjoy exploring datasets, applying statistical techniques and machine learning algorithms, and transforming raw information into meaningful insights that support evidence-based decision-making and build precise predictive models.",
    location: "Uttara, Dhaka-1230, Bangladesh",
    email: "arfinmahmudshiblu687@gmail.com",
    profileImage: "assets/images/IMG-20240308-WA0003.jpg",
    profileAlt: "Arfin Mahmud Shiblu — Statistical Data Analyst and Data Scientist",
    resumePath: "assets/cv/resume.pdf",
    resumeSummary:
      "Download or preview my Curriculum Vitae summarizing my academic background in Statistics, analytical projects, technical skills, and research interests."
  },

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/arfin-mahmud-3780ab254", icon: "linkedin" },
    { label: "GitHub", url: "https://github.com/arfinmahmudshiblu", icon: "github" },
    { label: "Kaggle", url: "https://www.kaggle.com/arfinmahmudshiblu", icon: "award" },
    { label: "Email", url: "mailto:arfinmahmudshiblu687@gmail.com", icon: "mail" }
  ],

  highlights: [
    { value: "Statistics", label: "Academic Foundation" },
    { value: "3", label: "Featured Case Studies" },
    { value: "6", label: "Core Skill Domains" },
    { value: "Open", label: "To Analytics & Research Roles" }
  ],

  about: {
    paragraphs: [
      "I am an aspiring Statistical Analyst and Data Analytics enthusiast with an academic background in Statistics. My interests include statistical analysis, exploratory data analysis, research, data visualization, and machine learning.",
      "I enjoy working with real-world datasets, identifying meaningful patterns, applying statistical methodologies, and communicating analytical findings through clear visualizations.",
      "I am continuously developing my technical and analytical skills to become a capable data professional who can contribute to research, business intelligence, and data-driven decision-making."
    ],
    pillars: [
      {
        icon: "sigma",
        title: "Statistical Rigor",
        description: "Grounds every analysis in probability theory, hypothesis testing, and assumption checks."
      },
      {
        icon: "search-check",
        title: "Analytical Thinking",
        description: "Breaks ambiguous questions into structured, testable analytical workflows."
      },
      {
        icon: "microscope",
        title: "Research Mindset",
        description: "Prioritizes reproducibility, honest interpretation, and documented limitations."
      },
      {
        icon: "line-chart",
        title: "Clear Communication",
        description: "Translates quantitative findings into accessible visualizations and narratives."
      }
    ]
  },

  /**
   * EDUCATION
   * Replace with your verified academic qualifications.
   */
  education: [
    {
       degree: "B.Sc. in Statistics",
       institution: "University of Chittagong",
       department: "Statistics",
       year: "2018",
       gpa: "3.16",
       description: "",
       highlights: ["Statistical Inference", "Data Analysis", "Data Science", "Machine Learning"]
     },
     {
       degree: "M.Sc. in Statistics",
       institution: "University of Chittagong",
       department: "Statistics",
       year: "2019",
       gpa: "3.13",
       description: "",
       highlights: ["Statistical Inference", "Data Analysis", "Data Science", "Machine Learning"]
    }
  ],

  /**
   * TECHNICAL SKILLS (6 Categories)
   * Leave proficiency omitted unless you have verified benchmarks.
   */
  skillCategories: [
    {
      title: "Statistical Analysis",
      icon: "sigma",
      skills: [
        "Descriptive Statistics",
        "Inferential Statistics",
        "Hypothesis Testing",
        "Probability Distributions",
        "Regression Analysis",
        "ANOVA",
        "Experimental Design",
        "Sampling Techniques",
        "Statistical Modeling",
        "Time Series Analysis",
        "Outlier Detection"
      ]
    },
    {
      title: "Programming & Data Analysis",
      icon: "code-2",
      skills: ["Python", "R", "SQL", "PostgreSQL", "pgAdmin", "Pandas", "NumPy", "SciPy", "Statsmodels", "Excel"]
    },
    {
      title: "Data Visualization",
      icon: "bar-chart-3",
      skills: ["Matplotlib", "Seaborn", "Plotly", "Power BI", "Tableau", "Microsoft Excel"]
    },
    {
      title: "Machine Learning",
      icon: "cpu",
      skills: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Regression Algorithms",
        "Classification Algorithms",
        "Clustering",
        "Feature Engineering",
        "Model Evaluation",
        "Cross-Validation",
        "Hyperparameter Tuning",
        "Scikit-learn"
      ]
    },
    {
      title: "Deep Learning & AI",
      icon: "brain-circuit",
      skills: ["TensorFlow", "PyTorch", "Neural Networks", "Natural Language Processing (NLP)", "Transformers", "OpenAI Technologies"]
    },
    {
      title: "Tools & Web Technologies",
      icon: "wrench",
      skills: ["Jupyter Notebook", "Google Colab", "Git & GitHub", "VS Code", "Kaggle", "HTML5", "CSS3", "JavaScript"]
    }
  ],

  /**
   * FEATURED PROJECTS
   * Categories supported:
   * - "Statistical Analysis"
   * - "SQL Analysis"
   * - "Exploratory Data Analysis"
   * - "Data Visualization"
   * - "Machine Learning"
   */
  projects: [
    {
      id: "student-performance-stats",
      title: "Student Performance Statistical Analysis",
      category: "Statistical Analysis",
      datasetProvenance: "Public Educational Dataset (Workflow Showcase)",
      thumbnail: "assets/projects/student-performance.svg",
      shortDescription:
        "An analytical study of student performance data using statistical techniques to explore score distributions, identify patterns, examine relationships between variables, and evaluate meaningful differences.",
      tools: ["Python", "Pandas", "NumPy", "SciPy", "Matplotlib"],
      methods: [
        "Data Cleaning",
        "Descriptive Statistics",
        "Skewness & Kurtosis",
        "Correlation Analysis",
        "Outlier Detection",
        "Hypothesis Testing"
      ],
      githubUrl: "https://github.com/your-username/student-performance-statistical-analysis",
      demoUrl: "",
      caseStudy: {
        context: "Educational assessment datasets help quantify how study habits, preparation, and demographic factors relate to exam scores.",
        problemStatement: "Evaluate whether observed score differences across student subgroups reflect statistically significant patterns rather than random variation.",
        objectives: [
          "Compute central tendency (mean, median, mode) and dispersion (variance, standard deviation, IQR).",
          "Assess distribution shape via skewness, kurtosis, and normality diagnostics.",
          "Test group differences and pairwise correlations at a defined significance level."
        ],
        datasetInfo: "Tabular student exam records containing categorical group attributes and numerical subject scores. (Replace with your exact dataset source link when publishing.)",
        cleaning: "Checked for missing values, standardized column names, verified score bounds, and inspected extreme values using IQR and Z-score rules.",
        eda: "Generated histograms, box plots, and correlation matrices to inspect univariate spread and bivariate relationships.",
        statisticalMethodology: {
          nullHypothesis: "H0: Group means / distributions across compared student categories are equal (no significant difference).",
          altHypothesis: "H1: At least one group differs significantly in mean or distribution.",
          alpha: "0.05 (5% significance level)",
          testResults: "Pending verified notebook output — add your exact test statistic, p-value, confidence interval, and effect size here.",
          assumptions: "Checked normality, homogeneity of variance (Levene's test), and independence of observations before selecting parametric vs. non-parametric tests."
        },
        results: "Documented full analytical workflow from raw data inspection to hypothesis test interpretation. (Insert your exact computed metrics from your notebook.)",
        limitations: "Observational dataset limits causal claims; results depend on sample composition and potential confounding variables.",
        conclusion: "Demonstrates end-to-end statistical reasoning, assumption verification, and reproducible reporting.",
        reproducibility: "Python 3.x, pandas, numpy, scipy, matplotlib. Run notebook sequentially from data ingestion to hypothesis testing."
      }
    },
    {
      id: "zepto-ecommerce-sql",
      title: "Zepto E-commerce SQL Data Analysis",
      category: "SQL Analysis",
      datasetProvenance: "Public E-Commerce Dataset (SQL Workflow)",
      thumbnail: "assets/projects/zepto-sql.svg",
      shortDescription:
        "An SQL-based analysis of e-commerce product data focused on exploring inventory patterns, pricing structures, product availability, and potential business insights.",
      tools: ["PostgreSQL", "SQL", "pgAdmin"],
      methods: [
        "Data Cleaning",
        "Inventory Analysis",
        "Pricing Analysis",
        "Category-wise Aggregation",
        "Availability Analysis",
        "SQL Joins & Grouping"
      ],
      githubUrl: "https://github.com/your-username/zepto-ecommerce-sql-analysis",
      demoUrl: "",
      caseStudy: {
        context: "Quick-commerce platforms rely on accurate SKU inventory tracking, discount pricing strategies, and stock availability monitoring.",
        problemStatement: "Query and structure raw e-commerce product records in PostgreSQL to uncover pricing anomalies, stock-out patterns, and category distributions.",
        objectives: [
          "Audit product records for duplicate SKUs, zero/null prices, and unit-weight consistency.",
          "Aggregate inventory value, discount percentages, and out-of-stock rates by category.",
          "Write reusable, well-commented SQL queries for business reporting."
        ],
        datasetInfo: "E-commerce product catalog table including category, product name, MRP, discount percent, discounted selling price, weight, and stock status.",
        cleaning: "Filtered invalid zero-MRP rows, converted paise/currency units consistently, and normalized text categories in PostgreSQL.",
        eda: "Used GROUP BY, HAVING, CASE statements, and aggregate functions to profile category volume and price tiers.",
        statisticalMethodology: null,
        results: "Structured SQL query suite ready for business intelligence dashboards. (Add your exact query output figures once finalized.)",
        limitations: "Static catalog snapshot without time-stamped order velocity or customer demand logs.",
        conclusion: "Showcases clean relational querying, data auditing, and business-oriented SQL aggregation.",
        reproducibility: "PostgreSQL + pgAdmin. Import CSV into schema and execute numbered .sql analysis scripts."
      }
    },
    {
      id: "titanic-eda",
      title: "Titanic Dataset Exploratory Data Analysis",
      category: "Exploratory Data Analysis",
      datasetProvenance: "Classic Public Dataset (Kaggle / Seaborn)",
      thumbnail: "assets/projects/titanic-eda.svg",
      shortDescription:
        "An exploratory analysis of the Titanic dataset to investigate passenger characteristics, survival patterns, and relationships between selected features.",
      tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      methods: [
        "Missing Value Analysis",
        "Exploratory Data Analysis",
        "Feature Analysis",
        "Survival Pattern Analysis",
        "Comparative Statistics",
        "Data Visualization"
      ],
      githubUrl: "https://github.com/your-username/titanic-eda",
      demoUrl: "",
      caseStudy: {
        context: "The Titanic passenger manifest is a foundational dataset for practicing missing-data diagnostics, feature engineering, and survival comparison.",
        problemStatement: "Explore how passenger demographics, ticket class, fare, and family size relate to survival outcomes.",
        objectives: [
          "Quantify missingness across Age, Cabin, and Embarked columns.",
          "Compare survival rates across passenger class, sex, and age groups.",
          "Visualize multi-feature interactions cleanly with Seaborn and Matplotlib."
        ],
        datasetInfo: "Standard Titanic passenger dataset containing survival indicator, Pclass, Sex, Age, SibSp, Parch, Fare, and Embarked.",
        cleaning: "Profiled missing values, evaluated imputation strategies for Age by Pclass/Sex, and flagged Cabin sparsity.",
        eda: "Created count plots, stacked survival proportions, violin plots for Age/Fare, and correlation heatmaps.",
        statisticalMethodology: {
          nullHypothesis: "H0: Survival outcome is independent of categorical passenger attributes (e.g., Pclass, Sex).",
          altHypothesis: "H1: Survival outcome is associated with passenger attributes.",
          alpha: "0.05",
          testResults: "Supports Chi-square test of independence and comparative proportion analysis (add your exact computed values).",
          assumptions: "Verified expected cell frequencies >= 5 for Chi-square validity."
        },
        results: "Clear visual and tabular breakdown of passenger survival disparities across socio-economic and demographic segments.",
        limitations: "Missing age and cabin records introduce uncertainty if imputed naively.",
        conclusion: "Demonstrates disciplined EDA, missing-value reasoning, and clear visual storytelling.",
        reproducibility: "Python 3.x, pandas, matplotlib, seaborn in Jupyter Notebook."
      }
    }
  ],

  researchInterests: [
    { icon: "sigma", title: "Statistical Research", description: "Inference, distribution theory, and robust hypothesis testing." },
    { icon: "trending-up", title: "Predictive Analytics", description: "Translating historical patterns into calibrated forecasts." },
    { icon: "shield-alert", title: "Risk Analytics", description: "Quantifying uncertainty, tail events, and variance." },
    { icon: "bar-chart-2", title: "Business Intelligence", description: "KPI design, SQL reporting, and decision-ready dashboards." },
    { icon: "cpu", title: "Machine Learning", description: "Interpretable supervised & unsupervised modeling with validation." },
    { icon: "compass", title: "Data-Driven Decisions", description: "Connecting quantitative evidence directly to practical action." },
    { icon: "flask-conical", title: "Applied Statistics", description: "Experimental design, ANOVA, and survey data analysis." },
    { icon: "book-open", title: "Research Methodology", description: "Reproducible workflows, assumption checks, and clear reporting." }
  ],

  /**
   * OPTIONAL SECTIONS
   * Leave as [] to hide automatically until you add verified entries.
   */
  publications: [],
  experience: [],
  certifications: [],
  testimonials: [],

  /**
   * GITHUB INTEGRATION
   * Set `username` to your real GitHub username to fetch public repos automatically
   * (cached in sessionStorage). Leave empty "" to display `featuredRepos` only.
   */
  github: {
    username: "",
    profileUrl: "https://github.com/your-username",
    featuredRepos: [
      {
        name: "student-performance-statistical-analysis",
        description: "Statistical workflow for score distribution, outlier detection, and hypothesis testing in Python.",
        language: "Python",
        url: "https://github.com/your-username/student-performance-statistical-analysis"
      },
      {
        name: "zepto-ecommerce-sql-analysis",
        description: "PostgreSQL queries for inventory auditing, pricing structure, and category insights.",
        language: "SQL",
        url: "https://github.com/your-username/zepto-ecommerce-sql-analysis"
      },
      {
        name: "titanic-eda",
        description: "Exploratory data analysis, missing-value diagnostics, and survival visualizations.",
        language: "Jupyter Notebook",
        url: "https://github.com/your-username/titanic-eda"
      }
    ]
  },

  /**
   * BLOG & KNOWLEDGE SHARING
   * Expandable list of technical notes & articles.
   */
  blogPosts: [
    {
      id: "hypothesis-testing-checklist",
      title: "A Practical Checklist Before Interpreting P-Values",
      category: "Statistics",
      date: "Editable Template",
      readingTime: "4 min read",
      tags: ["Hypothesis Testing", "Inference", "Assumptions"],
      excerpt: "Why checking sample size, test assumptions, confidence intervals, and effect sizes matters just as much as p < 0.05.",
      content: [
        "A p-value alone tells you how compatible your sample data are with a null hypothesis model—not the practical importance of an effect.",
        "Before drawing conclusions, verify: (1) independence of observations, (2) distributional or variance assumptions, (3) confidence intervals for uncertainty bounds, and (4) standardized effect sizes.",
        "Replace this template note with your own statistical write-ups in js/data.js."
      ]
    },
    {
      id: "eda-workflow-guide",
      title: "Structured Exploratory Data Analysis (EDA) Workflow",
      category: "Data Analysis",
      date: "Editable Template",
      readingTime: "5 min read",
      tags: ["EDA", "Python", "Data Cleaning"],
      excerpt: "A repeatable sequence for auditing data types, missingness patterns, distributions, and bivariate relationships.",
      content: [
        "Effective EDA starts before plotting: inspect schema, units, duplicate keys, and missing-value mechanisms (MCAR, MAR, MNAR).",
        "Move systematically from univariate summaries (mean, median, IQR, skewness) to bivariate relationships (scatter plots, correlation matrices, group comparisons).",
        "Document every cleaning decision so your analysis remains reproducible."
      ]
    },
    {
      id: "sql-aggregation-patterns",
      title: "Essential SQL Patterns for Inventory & Pricing Analytics",
      category: "SQL",
      date: "Editable Template",
      readingTime: "4 min read",
      tags: ["SQL", "PostgreSQL", "Analytics"],
      excerpt: "Using CTEs, CASE expressions, and grouped aggregations to audit product catalogs and pricing tiers.",
      content: [
        "Relational databases are often the first stop in real-world analytics. Clean Common Table Expressions (CTEs) keep multi-step transformations readable.",
        "Always validate denominator counts when calculating discount percentages or out-of-stock rates across categories.",
        "Edit or add new articles anytime inside js/data.js."
      ]
    }
  ],

  /**
   * CONTACT FORM CONFIGURATION
   * Provider options: "formspree" | "netlify"
   * For Formspree, paste your form endpoint URL (e.g., "https://formspree.io/f/xxxxxxx").
   */
  contact: {
    provider: "formspree",
    formspreeEndpoint: ""
  }
};
