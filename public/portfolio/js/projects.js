/* =========================================================
   projects.js  -  ALL PROJECT DATA LIVES HERE
   ---------------------------------------------------------
   HOW TO EDIT:
   1. Drop your screenshots into images/HR, images/Loan,
      images/Telecom, images/Ecommerce.
   2. Update the "image" and "gallery" filenames below so they
      match your ACTUAL file names exactly (case sensitive).
   3. Add your GitHub / dashboard links in "github" and
      "dashboard". Leave them as "" to hide the button.
   Everything on the site (cards, filters, detail pages,
   galleries, lightbox) is generated from this one file.
   ========================================================= */

/* Personal contact info - edit in one place.
   NOTE: phone is intentionally NOT shown in the hero.
   Set showPhone to true if you ever want it displayed. */
const CONTACT_INFO = {
  name: "Sahil Surve",
  email: "sahilsurve113@gmail.com",
  phone: "8421732538",
  showPhone: false,
  location: "Pune, Maharashtra, India",
  linkedin: "https://www.linkedin.com/in/sahil-surve-0a766a37",
  github: "https://github.com/sahilsurve10297-wq",
  resume: "resume/Sahil_Surve_Resume.pdf",
};

const projects = [
  /* ---------------- E-COMMERCE ---------------- */
  {
    slug: "ecommerce",
    title: "E-Commerce Product & Customer Analytics",
    shortTitle: "E-Commerce Analytics",
    description:
      "Analyzed e-commerce product and customer review data to understand pricing patterns, product performance, ratings, reviews, customer sentiment and category-level trends.",
    category: ["Python", "SQL", "Power BI", "Excel", "Business Analytics"],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel", "SQL", "PostgreSQL", "Power BI"],
    image: "images/Ecommerce/dashboard.png",
    gallery: [
      "images/Ecommerce/dashboard.png",
      "images/Ecommerce/analysis.png",
      "images/Ecommerce/eda.png",
    ],
    github: "",
    dashboard: "",
    problem:
      "Online catalogues contain thousands of products with very uneven pricing, ratings and review volumes. Without structured analysis it is difficult to tell which products and categories actually perform well and how customers feel about them.",
    objectives: [
      "Clean and prepare raw product and review data for analysis",
      "Compare product performance across categories",
      "Study pricing patterns and discount behaviour",
      "Understand rating distribution and review volume",
      "Derive sentiment signals from customer reviews",
      "Summarise findings as KPIs and business insights",
    ],
    dataset:
      "Product-level data (product name, category, price, discount, rating, rating count) together with customer review text. Add the exact row/column counts of your dataset here.",
    cleaning: [
      "Checked and handled missing values in price, rating and review fields",
      "Removed duplicate product records",
      "Corrected data types (price and rating converted from text to numeric)",
      "Stripped currency symbols, commas and percentage signs",
      "Standardised category names for consistent grouping",
      "Created derived columns such as discount amount and price bands",
    ],
    eda: [
      "Category-wise product distribution",
      "Price and discount distribution analysis",
      "Rating distribution and top/bottom rated products",
      "Review count vs rating relationship",
      "Basic sentiment grouping of review text",
      "Category-level performance comparison",
    ],
    kpis: [
      "Total Products Analyzed",
      "Number of Categories",
      "Average Product Rating",
      "Average Discount %",
      "Total Reviews Analyzed",
      "Top Performing Category",
    ],
    insights: [
      "Write your first key insight here (e.g. how discounts relate to rating volume).",
      "Write your second insight here (e.g. which categories dominate the catalogue).",
      "Write your third insight here (e.g. what review volume says about product trust).",
    ],
    recommendations: [
      "Add your first business recommendation here.",
      "Add your second business recommendation here.",
      "Add your third business recommendation here.",
    ],
  },

  /* ---------------- LOAN ---------------- */
  {
    slug: "loan",
    title: "Loan Underwriting & Customer Behavior Analysis",
    shortTitle: "Loan Underwriting Analysis",
    description:
      "Analyzed customer, behavioral, application and transaction data to understand customer profiles, loan application behavior, financial activity and conversion patterns.",
    category: ["Python", "SQL", "Power BI", "Excel", "Business Analytics"],
    technologies: ["Python", "Pandas", "NumPy", "SQL", "PostgreSQL", "Excel", "Power BI"],
    image: "images/Loan/dashboard.png",
    gallery: [
      "images/Loan/dashboard.png",
      "images/Loan/analysis.png",
      "images/Loan/eda.png",
    ],
    github: "",
    dashboard: "",
    problem:
      "Lenders receive far more applications than they approve. Understanding who applies, how they behave financially and where applications drop off is essential for better underwriting decisions.",
    objectives: [
      "Combine customer, application, behavioural and transaction data",
      "Segment customers by income, activity and existing loans",
      "Analyse the loan application funnel and conversion",
      "Study transaction behaviour of applicants",
      "Surface risk-oriented patterns for underwriting",
    ],
    dataset:
      "Customer master data, loan application records, behavioural activity data and transaction history. Add your exact table and record counts here.",
    cleaning: [
      "Handled missing values across customer and application tables",
      "Removed duplicate customer and application records",
      "Corrected data types for dates, amounts and identifiers",
      "Joined multiple tables on customer ID using SQL",
      "Created derived features such as income bands and activity flags",
    ],
    eda: [
      "Customer segmentation by income and profile",
      "Loan application volume and status analysis",
      "Application-to-approval conversion analysis",
      "Existing loan and obligation analysis",
      "Customer activity and engagement analysis",
      "Transaction pattern analysis",
    ],
    kpis: [
      "Total Customers",
      "Total Loan Applications",
      "Application Conversion Rate",
      "Average Applicant Income",
      "Customers with Existing Loans",
      "Average Transaction Value",
    ],
    insights: [
      "Write your first insight about applicant profiles here.",
      "Write your second insight about conversion behaviour here.",
      "Write your third insight about transaction activity here.",
    ],
    recommendations: [
      "Add your first underwriting recommendation here.",
      "Add your second recommendation here.",
      "Add your third recommendation here.",
    ],
  },

  /* ---------------- TELECOM ---------------- */
  {
    slug: "telecom",
    title: "Telecom Customer Churn & Usage Analysis",
    shortTitle: "Telecom Customer Analysis",
    description:
      "Analyzed telecom customer and usage data to understand customer behavior, service patterns, churn-related trends and opportunities to improve customer retention.",
    category: ["Python", "SQL", "Power BI", "Excel", "Business Analytics"],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel", "PostgreSQL", "Power BI"],
    image: "images/Telecom/churn.png",
    gallery: [
      "images/Telecom/churn.png",
      "images/Telecom/dashboard.png",
      "images/Telecom/usage.png",
    ],
    github: "",
    dashboard: "",
    problem:
      "Telecom operators lose revenue when customers leave. The business needs to know which customer groups churn, what usage patterns precede churn and where retention effort should be focused.",
    objectives: [
      "Understand the customer base and service mix",
      "Analyse churn across customer segments",
      "Study call, data and usage patterns",
      "Identify usage behaviour linked with churn",
      "Present findings through clear dashboards",
    ],
    dataset:
      "Telecom customer records with demographics, subscribed services, contract details, tenure, billing and usage information. Add your exact record count here.",
    cleaning: [
      "Handled missing values in charges and usage fields",
      "Removed duplicate customer records",
      "Converted charge and tenure fields to correct numeric types",
      "Standardised categorical service labels",
      "Created tenure buckets and usage bands",
    ],
    eda: [
      "Overall churn rate and churn by segment",
      "Tenure vs churn analysis",
      "Contract type and service usage analysis",
      "Monthly charges distribution",
      "Customer segmentation by usage",
      "KPI summary and dashboard visualisation",
    ],
    kpis: [
      "Total Customers",
      "Churn Rate",
      "Average Tenure",
      "Average Monthly Charges",
      "Highest Churn Segment",
      "Retained Customers",
    ],
    insights: [
      "Write your first churn insight here.",
      "Write your second insight about usage patterns here.",
      "Write your third insight about segments here.",
    ],
    recommendations: [
      "Add your first retention recommendation here.",
      "Add your second recommendation here.",
      "Add your third recommendation here.",
    ],
  },

  /* ---------------- HR ---------------- */
  {
    slug: "hr",
    title: "HR Analytics & Workforce Analysis",
    shortTitle: "HR Analytics",
    description:
      "Analyzed employee data including working hours, salary, incentives and attendance to understand workforce performance, attendance patterns and employee-related metrics.",
    category: ["Python", "SQL", "Power BI", "Excel", "Business Analytics"],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel", "PostgreSQL", "Power BI"],
    image: "images/HR/dashboard.png",
    gallery: [
      "images/HR/dashboard.png",
      "images/HR/attendance.png",
      "images/HR/salary.png",
    ],
    github: "",
    dashboard: "",
    problem:
      "HR teams hold a lot of operational data on hours, salary, incentives and attendance, but it is rarely combined into a single view that explains workforce performance.",
    objectives: [
      "Build a consolidated view of employee data",
      "Analyse salary and incentive distribution",
      "Study attendance and working-hour patterns",
      "Compare performance-related metrics",
      "Report workforce KPIs for management",
    ],
    dataset:
      "Employee-level data covering working hours, salary, incentives and attendance records. Add your exact employee count and time period here.",
    cleaning: [
      "Handled missing attendance and incentive entries",
      "Removed duplicate employee rows",
      "Corrected date and numeric data types",
      "Standardised department and designation labels",
      "Derived fields such as attendance percentage and total pay",
    ],
    eda: [
      "Employee distribution analysis",
      "Salary distribution and comparison",
      "Attendance rate analysis",
      "Working hours analysis",
      "Incentive distribution analysis",
      "Workforce trend and KPI reporting",
    ],
    kpis: [
      "Total Employees",
      "Average Working Hours",
      "Average Attendance %",
      "Average Salary",
      "Total Incentives Paid",
      "Top Performing Department",
    ],
    insights: [
      "Write your first workforce insight here.",
      "Write your second insight about attendance here.",
      "Write your third insight about salary or incentives here.",
    ],
    recommendations: [
      "Add your first HR recommendation here.",
      "Add your second recommendation here.",
      "Add your third recommendation here.",
    ],
  },
];

/* =========================================================
   RENDERING HELPERS
   ========================================================= */

/* Detail pages live in /projects/, so they need "../" in front
   of every asset path. This works out the correct prefix. */
const BASE_PATH = window.location.pathname.indexOf("/projects/") !== -1 ? "../" : "";

function getProject(slug) {
  return projects.filter(function (p) { return p.slug === slug; })[0];
}

/* Creates an <img>. If the file is missing, a friendly
   "add your screenshot" placeholder is shown instead. */
function createImage(src, alt, folderHint) {
  const img = document.createElement("img");
  img.src = BASE_PATH + src;
  img.alt = alt;
  img.loading = "lazy";
  img.onerror = function () {
    const box = document.createElement("div");
    box.className = "img-placeholder";
    box.innerHTML =
      "<strong>Image not found</strong>" +
      "Add <code>" + src + "</code>" +
      (folderHint ? "<br>or edit the filename in js/projects.js" : "");
    if (img.parentNode) img.parentNode.replaceChild(box, img);
  };
  return img;
}

function tagsHTML(list) {
  return list.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
}

/* ---- Project cards (index.html + projects.html) ---- */
function renderProjectCards(containerId, limit) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  const list = limit ? projects.slice(0, limit) : projects;

  wrap.innerHTML = "";
  list.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.setAttribute("data-categories", p.category.join(","));

    const thumb = document.createElement("div");
    thumb.className = "thumb";
    thumb.appendChild(createImage(p.image, p.title + " project screenshot", true));
    card.appendChild(thumb);

    const body = document.createElement("div");
    body.className = "project-body";
    body.innerHTML =
      "<h3>" + p.title + "</h3>" +
      "<p>" + p.description + "</p>" +
      '<div class="tag-list">' + tagsHTML(p.technologies.slice(0, 6)) + "</div>" +
      '<div class="project-actions">' +
        '<a class="btn btn-primary" href="' + BASE_PATH + "projects/" + p.slug + '.html">View Project</a>' +
        (p.github
          ? '<a class="btn btn-outline" href="' + p.github + '" target="_blank" rel="noopener">GitHub</a>'
          : '<span class="btn btn-ghost" title="Add the GitHub URL in js/projects.js">GitHub link: add in projects.js</span>') +
      "</div>";
    card.appendChild(body);
    wrap.appendChild(card);
  });

  /* Clicking the thumbnail opens the lightbox gallery */
  attachLightboxToCards(wrap);
}

function attachLightboxToCards(wrap) {
  const thumbs = wrap.querySelectorAll(".thumb");
  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener("click", function () {
      const img = thumb.querySelector("img");
      if (!img) return;
      openLightbox([{ src: img.src, alt: img.alt }], 0);
    });
  });
}

/* ---- Filter buttons on projects.html ---- */
function initProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      document.querySelectorAll(".project-card").forEach(function (card) {
        const cats = (card.getAttribute("data-categories") || "").split(",");
        const show = filter === "All" || cats.indexOf(filter) !== -1;
        card.style.display = show ? "flex" : "none";
      });
    });
  });
}

/* ---- Full project detail page ---- */
function renderProjectDetail(slug) {
  const p = getProject(slug);
  const root = document.getElementById("project-detail");
  if (!p || !root) return;

  document.title = p.title + " | Sahil Surve";

  function listBlock(title, items) {
    return (
      "<h2>" + title + "</h2><ul class='list-check'>" +
      items.map(function (i) { return "<li>" + i + "</li>"; }).join("") +
      "</ul>"
    );
  }

  function cardsBlock(title, items, note) {
    return (
      "<h2>" + title + "</h2>" +
      (note ? "<p class='note'>" + note + "</p>" : "") +
      "<div class='grid-3'>" +
      items.map(function (i) {
        return "<div class='card'><p style='margin:0'>" + i + "</p></div>";
      }).join("") +
      "</div>"
    );
  }

  root.innerHTML =
    "<section class='container'>" +
      "<span class='eyebrow'>Data Analytics Project</span>" +
      "<h1 style='font-size:clamp(1.8rem,4vw,2.8rem);text-transform:none'>" + p.title + "</h1>" +
      "<p style='max-width:70ch;color:var(--text-soft)'>" + p.description + "</p>" +
      "<div class='tag-list'>" + tagsHTML(p.technologies) + "</div>" +
      "<div class='project-actions'>" +
        (p.github
          ? "<a class='btn btn-primary' href='" + p.github + "' target='_blank' rel='noopener'>GitHub Repository</a>"
          : "<span class='btn btn-outline'>GitHub link — add in js/projects.js</span>") +
        (p.dashboard
          ? "<a class='btn btn-outline' href='" + p.dashboard + "' target='_blank' rel='noopener'>Live Dashboard</a>"
          : "<span class='btn btn-outline'>Dashboard link — add in js/projects.js</span>") +
      "</div>" +
      "<div id='hero-image' class='thumb' style='margin-top:26px;border-radius:16px;border:1px solid var(--border)'></div>" +
    "</section>" +

    "<section class='container'>" +
      "<h2>Business Problem</h2><p>" + p.problem + "</p>" +
      listBlock("Objectives", p.objectives) +
      "<h2>Dataset</h2><p>" + p.dataset + "</p>" +
      listBlock("Data Cleaning &amp; Preparation", p.cleaning) +
      listBlock("Exploratory Data Analysis", p.eda) +
      "<h2>KPIs Tracked</h2>" +
      "<p class='note' style='color:var(--text-soft)'>Values are intentionally left blank — fill them in from your own analysis in js/projects.js.</p>" +
      "<div class='grid-3'>" +
        p.kpis.map(function (k) {
          return "<div class='kpi'><div class='kpi-label'>" + k + "</div><div class='kpi-value'>—</div></div>";
        }).join("") +
      "</div>" +
    "</section>" +

    "<section class='container'>" +
      "<h2>Visualizations &amp; Gallery</h2>" +
      "<div class='gallery' id='project-gallery'></div>" +
    "</section>" +

    "<section class='container'>" +
      cardsBlock("Key Insights", p.insights, "Editable — replace with your real findings in js/projects.js.") +
    "</section>" +

    "<section class='container'>" +
      cardsBlock("Business Recommendations", p.recommendations, "Editable — replace with your own recommendations in js/projects.js.") +
      "<h2 style='margin-top:34px'>Tools Used</h2><div class='tag-list'>" + tagsHTML(p.technologies) + "</div>" +
      "<p style='margin-top:30px'><a class='btn btn-outline' href='" + BASE_PATH + "projects.html'>&larr; Back to all projects</a></p>" +
    "</section>";

  /* Hero image */
  document.getElementById("hero-image").appendChild(
    createImage(p.image, p.title + " main visualisation", true)
  );

  /* Gallery + lightbox */
  const galleryWrap = document.getElementById("project-gallery");
  const items = [];
  p.gallery.forEach(function (src, index) {
    const fig = document.createElement("figure");
    const img = createImage(src, p.title + " visualisation " + (index + 1), true);
    fig.appendChild(img);
    fig.addEventListener("click", function () {
      const imgs = [];
      galleryWrap.querySelectorAll("img").forEach(function (el) {
        imgs.push({ src: el.src, alt: el.alt });
      });
      const current = imgs.findIndex(function (o) { return o.src === img.src; });
      openLightbox(imgs, current < 0 ? 0 : current);
    });
    fig.tabIndex = 0;
    fig.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fig.click(); }
    });
    galleryWrap.appendChild(fig);
    items.push(src);
  });
}
