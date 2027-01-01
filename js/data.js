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
    { value: "6", label: "Featured Case Studies" },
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
      githubUrl: "",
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
      id: "ecommerce-inventory-postgresql",
      title: "E-commerce Inventory Analysis with PostgreSQL",
      category: "SQL Analysis",
      datasetProvenance: "E-commerce Inventory Dataset (3,732 Products, 14 Categories)",
      thumbnail: "assets/projects/student-performance.svg",
      shortDescription:
        "PostgreSQL analysis of 3,732 e-commerce inventory products across 14 categories using 16 SQL queries covering pricing, discounts, stock availability and category performance.",
      tools: ["PostgreSQL", "SQL", "pgAdmin"],
      methods: [
        "Data Cleaning",
        "Inventory Analysis",
        "Pricing Analysis",
        "Category-wise Aggregation",
        "Availability Analysis",
        "CTEs & Window Functions" ], githubUrl: "https://github.com/arfinmahmudshiblu/PostgreSQL_project",
      demoUrl: "",
      caseStudy: {
        context: "E-commerce platforms rely on accurate inventory tracking, discount pricing strategies, and stock availability monitoring across thousands of products.",
        problemStatement: "Analyse 3,732 e-commerce inventory products in PostgreSQL to uncover pricing, discount, stock availability and category performance patterns.",
        objectives: [
          "Clean and validate product records, including duplicate, zero-price and out-of-stock entries.",
          "Answer 16 business questions on pricing, discounts, revenue potential and category performance.",
          "Use CTEs, window functions, CASE expressions and aggregate functions for business reporting."
        ],
        datasetInfo: "E-commerce inventory table with 3,732 products across 14 categories, including category, product name, MRP, discount percent, discounted selling price, weight and stock status.",
        cleaning: "Checked for null values, duplicate products and invalid zero-price records, and standardised category values in PostgreSQL.",
        eda: "Used GROUP BY, HAVING, CASE expressions, CTEs and window functions across 16 SQL queries to profile category volume, pricing and discounts.",
        statisticalMethodology: null,
        results: "16 PostgreSQL queries covering pricing, discounts, stock availability, revenue potential and category performance, with business insights documented in the repository.",
        limitations: "Static inventory snapshot without time-stamped order velocity or customer demand logs.",
        conclusion: "Showcases PostgreSQL data cleaning, relational querying and business-oriented inventory and pricing analysis.",
        reproducibility: "PostgreSQL and pgAdmin; SQL scripts and documentation are available in the GitHub repository."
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
      githubUrl: "",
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
        reproducibility: "Python 3.x, pandas, matplotlib, seaborn in Jupyter Notebook."       }     },     {       id: "wine-quality-prediction",       title: "End-to-End Wine Quality Prediction",       category: "Machine Learning",       datasetProvenance: "Wine Quality Dataset (11 Physicochemical Features)",       thumbnail: "assets/projects/student-performance.svg",       shortDescription: "End-to-end wine quality prediction with FastAPI, Docker and Render deployment, served through a live web application.",       tools: ["Python", "Scikit-learn", "FastAPI", "Docker", "MongoDB", "Render"],       methods: ["Regression Modeling", "ML Pipeline", "Model Deployment", "REST API"],       githubUrl: "https://github.com/arfinmahmudshiblu/End-to-End-Wine-Quality-Prediction",       demoUrl: "https://end-to-end-wine-quality-prediction-sk9f.onrender.com",       caseStudy: {         context: "Predicting wine quality from physicochemical measurements as a deployed machine learning service.",         problemStatement: "Build a complete pipeline from data ingestion and model training to a live prediction API.",         objectives: ["Train a regression model on 11 physicochemical features.", "Serve predictions through a FastAPI application.", "Deploy the containerised app on Render."],         datasetInfo: "Wine quality records with 11 physicochemical input features and a quality score target.",         cleaning: "Validated feature ranges and handled missing or invalid values in the ingestion pipeline.",         eda: "Explored feature distributions and relationships with the quality target.",         statisticalMethodology: null,         results: "Live deployed application accepting feature inputs and returning a predicted wine quality score.",         limitations: "Predictions are limited to the feature ranges represented in the training data.",         conclusion: "Demonstrates end-to-end ML engineering from training pipeline to deployed API.",         reproducibility: "Python, scikit-learn, FastAPI and Docker; see the GitHub repository for setup and deployment steps."       }     },     {       id: "house-price-prediction",       title: "End-to-End House Price Prediction",       category: "Machine Learning",       datasetProvenance: "House Price Dataset",       thumbnail: "assets/projects/student-performance.svg",       shortDescription: "End-to-end house price prediction with XGBoost, Flask and SHAP explanations, deployed live on Render.",       tools: ["Python", "XGBoost", "Flask", "SHAP", "Docker", "Render"],       methods: ["Gradient Boosting", "Feature Engineering", "Model Explainability", "Model Deployment"],       githubUrl: "https://github.com/arfinmahmudshiblu/End-to-End-House-Price-Prediction",       demoUrl: "https://end-to-end-house-price-prediction-2ax9.onrender.com",       caseStudy: {         context: "Estimating house prices from property features with interpretable model outputs.",         problemStatement: "Build and deploy a regression model that predicts house prices and explains its predictions.",         objectives: ["Train an XGBoost regression model.", "Explain predictions with SHAP values.", "Deploy a Flask web application on Render."],         datasetInfo: "Tabular house price records with property attributes and sale price target.",         cleaning: "Handled missing values, encoded categorical features and prepared numeric inputs for modelling.",         eda: "Examined price distribution and relationships between property features and price.",         statisticalMethodology: null,         results: "Live deployed application returning a predicted house price with SHAP-based explanation.",         limitations: "Estimates reflect patterns in the training market and may not generalise to other regions or periods.",         conclusion: "Combines predictive modelling, explainability and deployment in one end-to-end project.",         reproducibility: "Python, XGBoost, Flask and SHAP; see the GitHub repository for setup and deployment steps."       }     },     {       id: "titanic-survival-prediction",       title: "End-to-End Titanic Survival Prediction",       category: "Machine Learning",       datasetProvenance: "Classic Public Dataset (Kaggle / Seaborn)",       thumbnail: "assets/projects/titanic-eda.svg",       shortDescription: "End-to-end Titanic survival prediction with a modular ML pipeline, Flask app and Docker deployment on Render. Test accuracy 83.8%.",       tools: ["Python", "Scikit-learn", "Flask", "Docker", "Render"],       methods: ["Classification Modeling", "ML Pipeline", "Feature Engineering", "Model Deployment"],       githubUrl: "https://github.com/arfinmahmudshiblu/End-to-End-Titanic_Dataset_Project",       demoUrl: "https://end-to-end-titanic-dataset-project.onrender.com",       caseStudy: {         context: "Predicting passenger survival from Titanic manifest features as a deployed classification service.",         problemStatement: "Build a modular machine learning pipeline and serve survival predictions through a web application.",         objectives: ["Engineer features from passenger attributes.", "Train and evaluate a classification model (83.8% test accuracy).", "Deploy a Flask application with Docker on Render."],         datasetInfo: "Titanic passenger dataset with survival indicator, class, sex, age, family size, fare and embarkation port.",         cleaning: "Imputed missing values and encoded categorical passenger attributes in the pipeline.",         eda: "Analysed survival patterns across passenger class, sex and age groups.",         statisticalMethodology: null,         results: "83.8% test accuracy, with a live deployed application returning survival predictions.",         limitations: "Historical dataset with missing age and cabin records; not representative of modern contexts.",         conclusion: "Shows a complete classification workflow from EDA to a deployed prediction app.",         reproducibility: "Python, scikit-learn, Flask and Docker; see the GitHub repository for setup and deployment steps."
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
    username: "arfinmahmudshiblu",
    profileUrl: "https://github.com/arfinmahmudshiblu",
    featuredRepos: [
      {
        name: "End-to-End-Wine-Quality-Prediction",
        description: "End-to-End Wine Quality Prediction with FastAPI, Docker and Render Deployment",
        language: "Jupyter Notebook",
        url: "https://github.com/arfinmahmudshiblu/End-to-End-Wine-Quality-Prediction"
      },
      {
        name: "End-to-End-House-Price-Prediction",
        description: "End-to-end house price prediction with XGBoost, Flask and SHAP explanations",
        language: "Jupyter Notebook",
        url: "https://github.com/arfinmahmudshiblu/End-to-End-House-Price-Prediction"
      },
      {
        name: "End-to-End-Titanic_Dataset_Project",
        description: "End-to-end Titanic survival prediction with modular ML pipeline, Flask app and Docker deployment on Render. Test accuracy 83.8%.",
        language: "Jupyter Notebook",
        url: "https://github.com/arfinmahmudshiblu/End-to-End-Titanic_Dataset_Project"       },       {         name: "End-to-End-Flower-Classification-Using-Yolov8",         description: "End-to-end flower classification (daisy vs dandelion) with YOLOv8, modular Python project with Kaggle notebook.",         language: "Python",         url: "https://github.com/arfinmahmudshiblu/End-to-End-Flower-Classification-Using-Yolov8"       },       {         name: "Fine_tune_LLM_using_QLoRA",         description: "End-to-end LLM fine-tuning with QLoRA (TinyLlama + OpenAssistant Guanaco), modular Python project with Kaggle notebook.",         language: "Jupyter Notebook",         url: "https://github.com/arfinmahmudshiblu/Fine_tune_LLM_using_QLoRA"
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
