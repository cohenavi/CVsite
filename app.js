/* ==========================================================================
   Avi Cohen, MD — Interactive Curriculum Vitae & Clinical Portfolio Logic
   ========================================================================== */

const CV_DATA = {
  diagnosticProcedures: [
    "Flexible bronchoscopy",
    "Endobronchial ultrasound (EBUS)",
    "Peripheral endobronchial ultrasound (radial EBUS)",
    "Robotic-assisted bronchoscopy",
    "Electromagnetic navigation bronchoscopy (ENB)",
    "Transbronchial cryobiopsy",
    "Transbronchial fine-needle aspiration (TBNA)",
    "Transbronchial forceps biopsy",
    "Bronchial brushing biopsy",
    "Endobronchial biopsy",
    "Medical thoracoscopy (pleuroscopy)",
    "Narrow band imaging (NBI)",
    "Diagnostic and therapeutic thoracentesis"
  ],

  therapeuticProcedures: [
    { name: "Rigid bronchoscopy" },
    { name: "Airway stenting (silicone and self-expanding metallic stents)" },
    { name: "Balloon bronchoplasty and airway dilation" },
    {
      name: "Endobronchial ablative therapy",
      subitems: ["Laser", "Argon Plasma Coagulation (APC)", "Cryotherapy & Electrocautery", "Microdebrider"]
    },
    { name: "Endobronchial valve placement" },
    { name: "Mitomycin C application and intralesional steroid injections" },
    { name: "Cyanoacrylate and fibrin glue application" },
    { name: "Bronchoscopic lung volume reduction (BLVR) for advanced COPD" },
    { name: "Bronchial thermoplasty for severe persistent asthma" },
    { name: "Percutaneous dilatational tracheostomy" },
    { name: "Thoracostomy (surgical and small-bore chest tube placement)" },
    { name: "Indwelling tunneled pleural catheter placement (PleurX™)" },
    { name: "Talc poudrage and slurry pleurodesis" }
  ],

  lungDiseases: [
    { name: "Lung cancer histological diagnosis, mediastinal staging, and multidisciplinary oncological coordination" },
    { name: "Malignant airway disease and central airway obstructions" },
    { name: "Pulmonary hemorrhage (massive and non-massive hemoptysis management)" },
    {
      name: "Benign airway disease",
      subitems: [
        "Post-intubation & post-tracheostomy tracheal stenosis",
        "Post-intubation airway injury",
        "Recurrent respiratory papillomatosis",
        "Sarcoidosis-related bronchial stenosis",
        "Granulomatosis with polyangiitis & bronchial stenosis",
        "Tracheobronchomalacia / Excessive dynamic airway collapse"
      ]
    },
    { name: "Lung transplant airway complications" },
    {
      name: "Malignant and benign pleural disease",
      subitems: [
        "Recurrent malignant pleural effusion",
        "Recurrent exudative pleural effusion of unknown etiology"
      ]
    }
  ],

  publications: [
    {
      title: "Precision and consistency of the passive leg raising maneuver for determining fluid responsiveness with bioreactance non-invasive cardiac output monitoring in critically ill patients and healthy volunteers",
      authors: "Chopra S, Thompson J, Shahangian S, Thapamager S, Moretta D, Gasho C, <strong>Cohen A</strong>, Nguyen B.",
      venue: "PLOS ONE · 14(9):e0222956",
      year: "2019",
      tags: ["Critical Care", "Hemodynamics"]
    },
    {
      title: "Augmented reality glasses improve adherence to evidence-based intubation practice",
      authors: "Alismail A, Thomas J, Daher N, <strong>Cohen A</strong>, Almutairi W, Terry M, Huang C, Tan L.",
      venue: "Advances in Medical Education and Practice · 10:279–286",
      year: "2019",
      tags: ["Augmented Reality", "Medical Education", "Airway"]
    },
    {
      title: "Augmented Reality-Assisted Percutaneous Dilatational Tracheostomy in Critically Ill Patients With Chronic Respiratory Disease",
      authors: "Gan A, <strong>Cohen A</strong>, Tan L.",
      venue: "Journal of Intensive Care Medicine · 34(2):153–155",
      year: "2019",
      tags: ["Augmented Reality", "Tracheostomy", "Critical Care"]
    },
    {
      title: "A multi-center evaluation of a disposable catheter to aid in correct positioning of the endotracheal tube after intubation in critically ill patients",
      authors: "<strong>Cohen A</strong>, Tan L, Fargo R, et al.",
      venue: "Journal of Critical Care · 48:222–227",
      year: "2018",
      tags: ["First Author", "Airway", "Critical Care"]
    },
    {
      title: "The use of augmented reality glasses in central line simulation: \"see one, simulate many, do one competently, and teach everyone\"",
      authors: "Huang CY, Thomas JB, Alismail A, <strong>Cohen A</strong>, et al.",
      venue: "Advances in Medical Education and Practice · 9:357–363",
      year: "2018",
      tags: ["Augmented Reality", "Simulation"]
    },
    {
      title: "Impact of a lung ultrasound course for rheumatology specialists (IMPACT-2)",
      authors: "Gasho CJ, Torralba KD, Chooljian DM, <strong>Cohen A</strong>, Dinh VA.",
      venue: "Clinical and Experimental Rheumatology",
      year: "2018",
      tags: ["Lung Ultrasound", "Education"]
    }
  ],

  abstracts: [
    {
      title: "Safety of Bronchoscopist-Directed Propofol Infusion During Endobronchial Ultrasound Bronchoscopy",
      authors: "<strong>Cohen A, MD</strong>; Chrissian A, MD.",
      venue: "CHEST Annual Meeting · Toronto, Canada (Poster Presentation)",
      year: "Nov 2017",
      tags: ["EBUS", "Sedation", "First Author"]
    },
    {
      title: "A Multi-Center Evaluation of a Disposable Catheter to Aid in Correct Positioning of the Endotracheal Tube after Intubation of Critically Ill Patients",
      authors: "<strong>Cohen A, MD</strong>; Tan L, MD; Fargo R, MD; Anholm JD, MD; Chopra S, MD; Gasho C, MD; Hansen J, MD; Huang C, MD; Moretta D, MD; Nguyen HB, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      tags: ["Airway", "Critical Care", "First Author"]
    },
    {
      title: "Impact of a Lung Ultrasound Course for Rheumatology Specialists (IMPACT-2)",
      authors: "Gasho C, MD; Chooljian D, MD; Torralba K, MD; <strong>Cohen A, MD</strong>; Dinh V, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      tags: ["Lung Ultrasound"]
    },
    {
      title: "The Use of Augmented Reality Glasses in Intubation Simulation",
      authors: "<strong>Cohen A, MD</strong>; Thomas J, BS; Almutairi W, RRT; Huang C, MD; Terry M, RRT; Alismail A, RRT; Tan L, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      tags: ["Augmented Reality", "Simulation", "First Author"]
    },
    {
      title: "The Use of Augmented Reality Glasses in Central Line Simulation",
      authors: "Huang C, MD; Thomas J, BS; <strong>Cohen A, MD</strong>; Almutairi W, RRT; Terry M, RRT; Alismail A, RRT; Tan L, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      tags: ["Augmented Reality", "Simulation"]
    },
    {
      title: "Ultrasonography Guided Diagnosis of a Diaphragmatic Defect Associated with a Percutaneous Hepatic Drain",
      authors: "<strong>Cohen A, MD</strong>; Tan L, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2016",
      tags: ["Ultrasound", "First Author"]
    },
    {
      title: "Pericardial Dissemination of Coccidioidomycosis: A Case Review Study",
      authors: "<strong>Cohen A, MD</strong>; Heidari A, MD; Johnson R, MD; Pearlman J, MD PhD; Sanchez N, MS IV.",
      venue: "58th National Annual Coccidioidomycosis Study Group · Phoenix, AZ",
      year: "Apr 2014",
      tags: ["Infectious Disease", "First Author"]
    },
    {
      title: "Cryptogenic Organizing Pneumonia with Concomitant IgA Nephropathy: A Possible Pathophysiologic Relationship?",
      authors: "Yaghoubian S, MD; <strong>Cohen A, MD</strong>.",
      venue: "American College of Physicians Conference · Marina Del Rey, CA",
      year: "Nov 2013",
      tags: ["Pulmonary Medicine"]
    },
    {
      title: "Tunneled Hemodialysis Catheter Placement by Interventional Radiology vs. General Surgery: A Morbidity, Mortality, and Cost Analysis in a Community Hospital",
      authors: "<strong>Cohen A, MD</strong>; Sarani S, MD; Yaghoubian S, MD; Heidari A, MD; Benson C, MSIII; Khan A, MSIII; Chu J, MSIII; Arabyan M, MSIII.",
      venue: "UCLA Solomon Scholar Research Conference",
      year: "Jun 2013",
      tags: ["Outcomes Research", "First Author"]
    },
    {
      title: "Voriconazole-Induced Photodermatitis in Refractory CNS Coccidioidomycosis Patients: A Retrospective Descriptive Study",
      authors: "Belay A, MD; Heidari A, MD; <strong>Cohen A, MD</strong>.",
      venue: "UCLA / Kern Medical Center Research Week",
      year: "Mar 2013",
      tags: ["Clinical Research"]
    },
    {
      title: "Impact of Dobutamine Stress Echo versus Nuclear Medicine Cardiac Stress Testing at a Medium-Sized Community Hospital",
      authors: "Chopra S, MD; Pearlman J, MD; <strong>Cohen A, MD</strong>; Dao P, MSIII; Khan A, MSIII; Arabyan M, MSIII; Arafeh M, MSIII; Dajani L, MSIII; Fellows Z, MSIII; Phung T, MSIII; Trinh R, MSIII.",
      venue: "UCLA / Kern Medical Center Research Week",
      year: "Mar 2013",
      tags: ["Cardiology", "Outcomes"]
    }
  ],

  lectures: [
    {
      title: "Sedation in Bronchoscopy",
      authors: "Michigan Bronchoscopy and Pleura Fellow Boot Camp",
      venue: "Virtual Meeting · Detroit, Michigan",
      year: "Jul 2020",
      tags: ["Bronchoscopy", "Fellowship Education"]
    },
    {
      title: "Lung Cancer Screening — How to Implement a Successful Program",
      authors: "Invited Grand Rounds & Programmatic Seminar",
      venue: "University of California, Irvine · Irvine, California",
      year: "Apr 2019",
      tags: ["Lung Cancer", "Screening"]
    },
    {
      title: "Pulmonary Embolism — An Evidence-Based Update on the Approach to Submassive PE",
      authors: "Invited Clinical Lecture",
      venue: "VA Loma Linda Healthcare System · Loma Linda, California",
      year: "May 2018",
      tags: ["Pulmonary Vascular", "Critical Care"]
    },
    {
      title: "A Review of Bronchoscopic Lung Volume Reduction",
      authors: "Invited Subspecialty Lecture",
      venue: "MD Anderson Cancer Center · Houston, Texas",
      year: "Nov 2017",
      tags: ["BLVR", "COPD", "Interventional Pulmonology"]
    }
  ],

  teaching: [
    {
      role: "Resident Critical Care Conference Coordinator",
      institution: "Loma Linda University Medical Center",
      period: "Dec 2016 – Jul 2017",
      description: "Organized and delivered bi-weekly one-hour lectures for residents rotating through the medical intensive care unit, covering ventilator management, post-cardiac arrest care, sedation, hemodynamic monitoring, vasopressors, and sepsis."
    },
    {
      role: "Resident Ultrasound Course Teaching Faculty",
      institution: "Loma Linda University Medical Center",
      period: "Jul 2016",
      description: "Served as hands-on faculty for an intensive full-day point-of-care ultrasound course training over 100 incoming multi-specialty residents on live-model echocardiography, lung ultrasound, vascular access, and eFAST exams."
    },
    {
      role: "Internal Medicine Chief Resident (PGY-3)",
      institution: "UCLA / Kern Medical Center",
      period: "Jul 2014 – Jul 2015",
      description: "Led resident education, clinical advocacy, and program operations—bridging resident staff, attending faculty, and hospital leadership while coordinating inpatient and outpatient schedules."
    },
    {
      role: "Resident Coordinator, ICU Simulation Lab",
      institution: "UCLA / Kern Medical Center",
      period: "Apr 2013 – Jul 2015",
      description: "Designed, programmed, and facilitated high-fidelity ACLS and critical care scenarios using advanced simulation platforms featuring airway management, defibrillation, and cardiac rhythm analysis."
    },
    {
      role: "Medical Student Curriculum Coordinator",
      institution: "UCLA / Kern Medical Center",
      period: "Jul 2012 – Jun 2014",
      description: "Contributed to undergraduate medical curriculum design and moderated weekly case-based lectures focused on core internal medicine pathology."
    },
    {
      role: "Introduction to Clinical Medicine Exam Proctor",
      institution: "Ross University School of Medicine",
      period: "Dec 2009",
      description: "Proctored, evaluated, and provided structured formative feedback on student clinical exams assessing history-taking and focused physical examination skills."
    }
  ]
};

// Build unified searchable index across the entire CV
function buildSearchIndex() {
  const items = [];

  CV_DATA.diagnosticProcedures.forEach((proc) => {
    items.push({
      title: proc,
      sub: "Diagnostic Interventional Pulmonology Procedure",
      category: "Services",
      view: "services",
      filter: "diagnostic"
    });
  });

  CV_DATA.therapeuticProcedures.forEach((proc) => {
    const subText = proc.subitems ? `Includes: ${proc.subitems.join(", ")}` : "Therapeutic Interventional Pulmonology Procedure";
    items.push({
      title: proc.name,
      sub: subText,
      category: "Services",
      view: "services",
      filter: "therapeutic"
    });
  });

  CV_DATA.lungDiseases.forEach((d) => {
    const subText = d.subitems ? d.subitems.join(" · ") : "Clinical Lung Disease Expertise";
    items.push({
      title: d.name,
      sub: subText,
      category: "Services",
      view: "services",
      filter: "diseases"
    });
  });

  CV_DATA.publications.forEach((pub) => {
    items.push({
      title: pub.title,
      sub: `${pub.venue} (${pub.year})`,
      category: "Publications",
      view: "scholarly",
      tab: "publications"
    });
  });

  CV_DATA.abstracts.forEach((abs) => {
    items.push({
      title: abs.title,
      sub: `${abs.venue} (${abs.year})`,
      category: "Abstracts",
      view: "scholarly",
      tab: "abstracts"
    });
  });

  CV_DATA.lectures.forEach((lec) => {
    items.push({
      title: lec.title,
      sub: `${lec.venue} (${lec.year})`,
      category: "Lectures",
      view: "scholarly",
      tab: "lectures"
    });
  });

  CV_DATA.teaching.forEach((t) => {
    items.push({
      title: t.role,
      sub: `${t.institution} · ${t.period}`,
      category: "Teaching",
      view: "teaching"
    });
  });

  const education = [
    { title: "Interventional Pulmonology Fellowship", sub: "Henry Ford Health System · Detroit, MI" },
    { title: "Pulmonary Disease & Critical Care Medicine Fellowship", sub: "Loma Linda University Health Center (2018)" },
    { title: "Internal Medicine Residency & Chief Resident", sub: "UCLA / Kern Medical Center (2015)" },
    { title: "Doctor of Medicine (MD)", sub: "Ross University School of Medicine (2012)" },
    { title: "B.S. Molecular, Cell & Developmental Biology", sub: "University of California, Los Angeles (UCLA)" }
  ];
  education.forEach((edu) => {
    items.push({
      title: edu.title,
      sub: edu.sub,
      category: "Training",
      view: "about"
    });
  });

  return items;
}

const SEARCH_INDEX = buildSearchIndex();

// DOM Elements
const appShell = document.getElementById("app-shell");
const mainArea = document.getElementById("main-area");
const navButtons = document.querySelectorAll("[data-view-target]");
const viewPanels = document.querySelectorAll(".view-panel");
const railCollapseBtn = document.getElementById("btn-rail-collapse");
const railExpandBtn = document.getElementById("btn-rail-expand");
const railBackdrop = document.getElementById("rail-backdrop");

// View Navigation
const VALID_VIEWS = ["home", "about", "services", "scholarly", "teaching", "technology", "contact"];
let currentView = "home";

function navigateTo(viewName, options = {}) {
  const target = VALID_VIEWS.includes(viewName) ? viewName : "home";
  currentView = target;

  // Toggle panels
  viewPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `view-${target}`);
  });

  // Update rail active item (only rail items receive active pill)
  document.querySelectorAll(".nav-rail-item[data-view-target]").forEach((btn) => {
    const isActive = btn.dataset.viewTarget === target;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-current", isActive ? "page" : "false");
  });

  // Adjust glow backdrop intensity for subviews
  mainArea.classList.toggle("subview-active", target !== "home");

  // Optional filter/tab jump
  if (target === "services" && options.filter) {
    setServiceFilter(options.filter);
  }
  if (target === "scholarly" && options.tab) {
    setScholarlyTab(options.tab);
  }

  // Close mobile rail if open
  appShell.classList.remove("mobile-rail-open");

  // Update URL hash cleanly without jumping
  if (window.location.hash !== `#${target}`) {
    history.replaceState(null, "", `#${target}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo(btn.dataset.viewTarget);
  });
});

// Rail Collapse / Mobile Drawer Toggle
function isMobileViewport() {
  return window.innerWidth <= 900;
}

railCollapseBtn.addEventListener("click", () => {
  if (isMobileViewport()) {
    appShell.classList.remove("mobile-rail-open");
  } else {
    appShell.classList.add("rail-collapsed");
  }
});

railExpandBtn.addEventListener("click", () => {
  if (isMobileViewport()) {
    appShell.classList.add("mobile-rail-open");
  } else {
    appShell.classList.remove("rail-collapsed");
  }
});

railBackdrop.addEventListener("click", () => {
  appShell.classList.remove("mobile-rail-open");
});

// Print CV buttons
document.querySelectorAll("[data-action='print-cv']").forEach((btn) => {
  btn.addEventListener("click", () => {
    window.print();
  });
});

// ==========================================================================
// Home Prompt Omni-Search
// ==========================================================================

const homeSearchInput = document.getElementById("home-search-input");
const homeSearchScope = document.getElementById("home-search-scope");
const homeSearchClear = document.getElementById("home-search-clear");
const searchResultsPanel = document.getElementById("search-results-panel");

function renderHomeSearch() {
  const query = homeSearchInput.value.trim().toLowerCase();
  const scope = homeSearchScope.value;

  if (!query) {
    searchResultsPanel.classList.remove("is-open");
    searchResultsPanel.innerHTML = "";
    return;
  }

  const matches = SEARCH_INDEX.filter((item) => {
    const scopeOk = scope === "all" || item.category.toLowerCase() === scope;
    if (!scopeOk) return false;
    return (
      item.title.toLowerCase().includes(query) ||
      item.sub.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  }).slice(0, 10);

  if (matches.length === 0) {
    searchResultsPanel.innerHTML = `
      <div class="search-result-meta">No matching entries for "${escapeHtml(homeSearchInput.value.trim())}". Try "EBUS", "augmented reality", "stenting", or "Henry Ford".</div>
    `;
    searchResultsPanel.classList.add("is-open");
    return;
  }

  const meta = `<div class="search-result-meta">${matches.length} matching ${matches.length === 1 ? "entry" : "entries"}</div>`;
  const rows = matches
    .map(
      (item, idx) => `
      <button type="button" class="search-result-item" data-result-idx="${idx}">
        <div>
          <div class="search-result-title">${escapeHtml(item.title)}</div>
          <div class="search-result-sub">${escapeHtml(item.sub)}</div>
        </div>
        <span class="search-result-tag">${escapeHtml(item.category)}</span>
      </button>
    `
    )
    .join("");

  searchResultsPanel.innerHTML = meta + rows;
  searchResultsPanel.classList.add("is-open");

  searchResultsPanel.querySelectorAll(".search-result-item").forEach((el) => {
    el.addEventListener("click", () => {
      const item = matches[Number(el.dataset.resultIdx)];
      navigateTo(item.view, { filter: item.filter, tab: item.tab });
    });
  });
}

homeSearchInput.addEventListener("input", renderHomeSearch);
homeSearchScope.addEventListener("change", renderHomeSearch);

homeSearchClear.addEventListener("click", () => {
  if (homeSearchInput.value) {
    homeSearchInput.value = "";
    renderHomeSearch();
    homeSearchInput.focus();
  } else {
    homeSearchInput.focus();
  }
});

// Quick Suggestion Chips
document.querySelectorAll(".quick-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.dataset.query;
    const view = chip.dataset.jumpView;
    if (view) {
      navigateTo(view);
      return;
    }
    if (q) {
      homeSearchInput.value = q;
      homeSearchScope.value = "all";
      renderHomeSearch();
      homeSearchInput.focus();
    }
  });
});

// Keyboard shortcuts: "/" focuses search on Home, "Escape" clears search
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT" && currentView === "home") {
    e.preventDefault();
    homeSearchInput.focus();
  } else if (e.key === "Escape" && document.activeElement === homeSearchInput) {
    homeSearchInput.value = "";
    renderHomeSearch();
    homeSearchInput.blur();
  }
});

// ==========================================================================
// Render Clinical Services View
// ==========================================================================

let activeServiceFilter = "all";

function renderServices() {
  const container = document.getElementById("services-grid");
  const blocks = [];

  if (activeServiceFilter === "all" || activeServiceFilter === "diagnostic") {
    blocks.push(`
      <article class="surface-card">
        <h2 class="card-heading">Diagnostic Procedures</h2>
        <ul class="service-list">
          ${CV_DATA.diagnosticProcedures.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>
    `);
  }

  if (activeServiceFilter === "all" || activeServiceFilter === "therapeutic") {
    blocks.push(`
      <article class="surface-card">
        <h2 class="card-heading">Therapeutic Interventions</h2>
        <ul class="service-list">
          ${CV_DATA.therapeuticProcedures
            .map(
              (item) => `
              <li>
                ${escapeHtml(item.name)}
                ${
                  item.subitems
                    ? `<div class="service-sublist">${item.subitems
                        .map((s) => `<span class="service-subtag">${escapeHtml(s)}</span>`)
                        .join("")}</div>`
                    : ""
                }
              </li>`
            )
            .join("")}
        </ul>
      </article>
    `);
  }

  if (activeServiceFilter === "all" || activeServiceFilter === "diseases") {
    blocks.push(`
      <article class="surface-card ${activeServiceFilter === "all" ? "service-card-full" : ""}">
        <h2 class="card-heading">Expertise in Lung &amp; Pleural Diseases</h2>
        <ul class="service-list">
          ${CV_DATA.lungDiseases
            .map(
              (item) => `
              <li>
                ${escapeHtml(item.name)}
                ${
                  item.subitems
                    ? `<div class="service-sublist">${item.subitems
                        .map((s) => `<span class="service-subtag">${escapeHtml(s)}</span>`)
                        .join("")}</div>`
                    : ""
                }
              </li>`
            )
            .join("")}
        </ul>
      </article>
    `);
  }

  container.innerHTML = blocks.join("");
}

function setServiceFilter(filter) {
  activeServiceFilter = filter;
  document.querySelectorAll("[data-service-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.serviceFilter === filter);
  });
  renderServices();
}

document.querySelectorAll("[data-service-filter]").forEach((btn) => {
  btn.addEventListener("click", () => setServiceFilter(btn.dataset.serviceFilter));
});

// ==========================================================================
// Render Scholarly Work View
// ==========================================================================

let activeScholarlyTab = "publications";
const scholarlyFilterInput = document.getElementById("scholarly-filter-input");

function renderScholarly() {
  const listEl = document.getElementById("scholarly-list");
  const query = scholarlyFilterInput.value.trim().toLowerCase();

  let source = CV_DATA.publications;
  if (activeScholarlyTab === "abstracts") source = CV_DATA.abstracts;
  if (activeScholarlyTab === "lectures") source = CV_DATA.lectures;

  const filtered = source.filter((item) => {
    if (!query) return true;
    const haystack = `${item.title} ${item.authors} ${item.venue} ${item.year} ${(item.tags || []).join(" ")}`.toLowerCase();
    return haystack.includes(query);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="surface-card">
        <p class="prose">No scholarly entries match "${escapeHtml(scholarlyFilterInput.value.trim())}".</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      (item) => `
      <article class="citation-card">
        <div class="citation-meta-row">
          <span class="citation-venue">${escapeHtml(item.venue)}</span>
          <span class="citation-date">${escapeHtml(item.year)}</span>
        </div>
        <h3 class="citation-title">${escapeHtml(item.title)}</h3>
        <p class="citation-authors">${item.authors}</p>
        ${
          item.tags && item.tags.length
            ? `<div class="citation-tags">${item.tags
                .map((t) => `<span class="citation-tag">${escapeHtml(t)}</span>`)
                .join("")}</div>`
            : ""
        }
      </article>
    `
    )
    .join("");
}

function setScholarlyTab(tab) {
  activeScholarlyTab = tab;
  document.querySelectorAll("[data-scholarly-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.scholarlyTab === tab);
  });
  renderScholarly();
}

document.querySelectorAll("[data-scholarly-tab]").forEach((btn) => {
  btn.addEventListener("click", () => setScholarlyTab(btn.dataset.scholarlyTab));
});

scholarlyFilterInput.addEventListener("input", renderScholarly);

// ==========================================================================
// Render Teaching & Leadership View
// ==========================================================================

function renderTeaching() {
  const grid = document.getElementById("teaching-grid");
  grid.innerHTML = CV_DATA.teaching
    .map(
      (item) => `
      <article class="teaching-card">
        <span class="teaching-period">${escapeHtml(item.period)}</span>
        <h3 class="teaching-role">${escapeHtml(item.role)}</h3>
        <div class="teaching-institution">${escapeHtml(item.institution)}</div>
        <p class="teaching-desc">${escapeHtml(item.description)}</p>
      </article>
    `
    )
    .join("");
}

// Utility
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ==========================================================================
// Initialize
// ==========================================================================

renderServices();
renderScholarly();
renderTeaching();

const initialHash = window.location.hash.replace("#", "").toLowerCase();
navigateTo(VALID_VIEWS.includes(initialHash) ? initialHash : "home");

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (VALID_VIEWS.includes(hash) && hash !== currentView) {
    navigateTo(hash);
  }
});
