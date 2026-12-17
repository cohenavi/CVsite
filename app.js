/* ==========================================================================
   Avi Cohen, MD — Showroom & Interactive CV Logic (DJI DESIGN.md)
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
      title: "The Safety and Durability of Bronchoscopic Lung Volume Reduction in Nonprimary Target Lobes",
      authors: "Priebe RA, Chard JJ, Kapadia D, Simoff MJ, <strong>Cohen A</strong>, Alnijoumi M.",
      venue: "J Bronchology Interv Pulmonol · 34(1):e01104 · PMID 43202542",
      year: "2027",
      eyebrow: "BLVR"
    },
    {
      title: "Impact of intensive care unit versus general ward monitoring on length of stay in chronic obstructive pulmonary disease patients after bronchoscopic lung volume reduction",
      authors: "Rabah AM, Jennings JH, Cherabuddi MR, Priebe RA, Hanania JF, <strong>Cohen A</strong>.",
      venue: "Ann Thorac Med · 21(2):76–81 · PMID 42077224",
      year: "2026",
      eyebrow: "BLVR · Senior Author"
    },
    {
      title: "Coronary Artery Calcification Identified on Lung Cancer Screening CT Scans: A Scoping Review",
      authors: "Al-Antary N, Hirko KA, Cassidy-Bushrow AE, Zarins KR, Simoff MJ, Song T, <strong>Cohen A</strong>, Neslund-Dudas C.",
      venue: "Chest · 168(3):719–736 · PMID 40254149",
      year: "2025",
      eyebrow: "Lung Cancer Screening"
    },
    {
      title: "Bronchoscopic Lung Volume Reduction: Effect on Symptoms and Lung Function in Patients With Emphysema Who Qualify for Lung Transplant",
      authors: "Franco-Palacios DJ, Priebe R, Simanovski J, Allenspach LL, Stagner L, Waynick LK, Wang Y, Lu M, Desai S, Kapadia D, <strong>Cohen A</strong>.",
      venue: "CHEST Pulm · 3(2):100117 · PMID 42548340",
      year: "2025",
      eyebrow: "BLVR · Senior Author"
    },
    {
      title: "Bone Plug in the Bronchoscopic Management of Postoperative Bronchopleural Fistulas",
      authors: "Duong DK, Debiane LG, <strong>Cohen A</strong>, Peralta AR, Diaz-Mendoza J, Simoff MJ.",
      venue: "Ann Thorac Surg Short Rep · 2(3):427–431 · PMID 39790421",
      year: "2024",
      eyebrow: "Interventional Bronchoscopy"
    },
    {
      title: "Optimizing clinical outcomes for bronchoscopic lung volume reduction with Zephyr® valves",
      authors: "Koster TD, Shah PL, Valipour A, Criner GJ, Herth FJF, Sue R, Hogarth DK, Martin RT, Mahajan AK, Alalawi R, Kopas L, <strong>Cohen A</strong>, Wood DE, Kurman J, Shargill NS, Dransfield M, Slebos DJ, Perch M.",
      venue: "Respir Med · 227:107639 · PMID 38642906",
      year: "2024",
      eyebrow: "BLVR · Review"
    },
    {
      title: "Artificial Intelligence Tool for Assessment of Indeterminate Pulmonary Nodules Detected with CT",
      authors: "Kim RY, Oke JL, Pickup LC, Munden RF, Dotson TL, Bellinger CR, <strong>Cohen A</strong>, Simoff MJ, Massion PP, Filippini C, Gleeson FV, Vachani A.",
      venue: "Radiology · 304(3):683–691 · PMID 35608444",
      year: "2022",
      eyebrow: "Artificial Intelligence"
    },
    {
      title: "Predicting Lymph Node Metastasis in Non-small Cell Lung Cancer: Prospective External and Temporal Validation of the HAL and HOMER Models",
      authors: "Martinez-Zayas G, Almeida FA, Yarmus L, Steinfort D, Lazarus DR, Simoff MJ, Saettele T, Murgu S, Dammad T, Duong DK, Mudambi L, Filner JJ, Molina S, Aravena C, Thiboutot J, Bonney A, Rueda AM, Debiane LG, Hogarth DK, Bedi H, Deffebach M, Sagar AS, Cicenia J, Yu DH, <strong>Cohen A</strong>, et al.",
      venue: "Chest · 160(3):1108–1120 · PMID 33932466",
      year: "2021",
      eyebrow: "Lung Cancer Staging"
    },
    {
      title: "Use of a covered self-expanding metal airway stent for severe dynamic collapse within a bronchial aortic graft conduit in a post-lung transplant patient",
      authors: "Priebe R, Duong DK, Simoff MJ, Mendoza JD, Debiane L, Peralta AR, <strong>Cohen A</strong>.",
      venue: "Respir Med Case Rep · 33:101392 · PMID 33786302",
      year: "2021",
      eyebrow: "Airway Stenting · Senior Author"
    },
    {
      title: "Impact of a lung ultrasound course for rheumatology specialists (IMPACT-2)",
      authors: "Gasho CJ, Torralba KD, Chooljian DM, <strong>Cohen A</strong>, Dinh VA.",
      venue: "Clin Exp Rheumatol · 37(3):380–384 · PMID 30183605",
      year: "2019",
      eyebrow: "Lung Ultrasound"
    },
    {
      title: "Augmented Reality-Assisted Percutaneous Dilatational Tracheostomy in Critically Ill Patients With Chronic Respiratory Disease",
      authors: "Gan A, <strong>Cohen A</strong>, Tan L.",
      venue: "J Intensive Care Med · 34(2):153–155 · PMID 30079789",
      year: "2019",
      eyebrow: "Augmented Reality"
    },
    {
      title: "Precision and consistency of the passive leg raising maneuver for determining fluid responsiveness with bioreactance non-invasive cardiac output monitoring in critically ill patients and healthy volunteers",
      authors: "Chopra S, Thompson J, Shahangian S, Thapamagar S, Moretta D, Gasho C, <strong>Cohen A</strong>, Nguyen HB.",
      venue: "PLoS One · 14(9):e0222956 · PMID 31560711",
      year: "2019",
      eyebrow: "Critical Care"
    },
    {
      title: "Augmented reality glasses improve adherence to evidence-based intubation practice",
      authors: "Alismail A, Thomas J, Daher NS, <strong>Cohen A</strong>, Almutairi W, Terry MH, Huang C, Tan LD.",
      venue: "Adv Med Educ Pract · 10:279–286 · PMID 31191075",
      year: "2019",
      eyebrow: "Augmented Reality"
    },
    {
      title: "A multi-center evaluation of a disposable catheter to aid in correct positioning of the endotracheal tube after intubation in critically ill patients",
      authors: "<strong>Cohen A</strong>, Tan L, Fargo R, Anholm JD, Gasho C, Yaqub K, Chopra S, Hansen J, Huang C, Moretta D, Washburn D, Bryant Nguyen H.",
      venue: "J Crit Care · 48:222–227 · PMID 30243202",
      year: "2018",
      eyebrow: "First Author"
    },
    {
      title: "The use of augmented reality glasses in central line simulation: \"see one, simulate many, do one competently, and teach everyone\"",
      authors: "Huang CY, Thomas JB, Alismail A, <strong>Cohen A</strong>, Almutairi W, Daher NS, Terry MH, Tan LD.",
      venue: "Adv Med Educ Pract · 9:357–363 · PMID 29785148",
      year: "2018",
      eyebrow: "Simulation"
    }
  ],

  abstracts: [
    {
      title: "That's Not a Tumor: Rare Finding of Tracheal Varices",
      authors: "Priebe RA, MD; <strong>Cohen A, MD</strong>; Vummidi D, MD.",
      venue: "CHEST Annual Meeting · Chicago, IL",
      year: "Oct 2025",
      eyebrow: "Poster Presentation"
    },
    {
      title: "Multisystem Langerhans Cell Histiocytosis With Recurrent Pleural Effusions: A Rare Pulmonary Manifestation",
      authors: "Shadid AM, MD; Major J, MD; <strong>Cohen A, MD</strong>.",
      venue: "CHEST Annual Meeting · Chicago, IL",
      year: "Oct 2025",
      eyebrow: "Poster Presentation"
    },
    {
      title: "Pneumothorax Ex Vacuo in Bronchoscopic Lung Volume Reduction",
      authors: "Priebe R, MD; <strong>Cohen A, MD</strong>; Peralta AR, MD; Kapadia DV, MD.",
      venue: "CHEST Annual Meeting · Honolulu, HI",
      year: "Oct 2023",
      eyebrow: "Poster Presentation"
    },
    {
      title: "Safety of Bronchoscopist-Directed Propofol Infusion During Endobronchial Ultrasound Bronchoscopy",
      authors: "<strong>Cohen A, MD</strong>; Chrissian A, MD.",
      venue: "CHEST Annual Meeting · Toronto, Canada",
      year: "Nov 2017",
      eyebrow: "First Author · Poster"
    },
    {
      title: "A Multi-Center Evaluation of a Disposable Catheter to Aid in Correct Positioning of the Endotracheal Tube after Intubation of Critically Ill Patients",
      authors: "<strong>Cohen A, MD</strong>; Tan L, MD; Fargo R, MD; Anholm JD, MD; Chopra S, MD; Gasho C, MD; Hansen J, MD; Huang C, MD; Moretta D, MD; Nguyen HB, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      eyebrow: "First Author"
    },
    {
      title: "Impact of a Lung Ultrasound Course for Rheumatology Specialists (IMPACT-2)",
      authors: "Gasho C, MD; Chooljian D, MD; Torralba K, MD; <strong>Cohen A, MD</strong>; Dinh V, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      eyebrow: "Ultrasound"
    },
    {
      title: "The Use of Augmented Reality Glasses in Intubation Simulation",
      authors: "<strong>Cohen A, MD</strong>; Thomas J, BS; Almutairi W, RRT; Huang C, MD; Terry M, RRT; Alismail A, RRT; Tan L, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      eyebrow: "First Author · AR"
    },
    {
      title: "The Use of Augmented Reality Glasses in Central Line Simulation",
      authors: "Huang C, MD; Thomas J, BS; <strong>Cohen A, MD</strong>; Almutairi W, RRT; Terry M, RRT; Alismail A, RRT; Tan L, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2017",
      eyebrow: "Augmented Reality"
    },
    {
      title: "Ultrasonography Guided Diagnosis of a Diaphragmatic Defect Associated with a Percutaneous Hepatic Drain",
      authors: "<strong>Cohen A, MD</strong>; Tan L, MD.",
      venue: "California Thoracic Society Conference · Carmel, CA",
      year: "Jan 2016",
      eyebrow: "First Author"
    },
    {
      title: "Pericardial Dissemination of Coccidioidomycosis: A Case Review Study",
      authors: "<strong>Cohen A, MD</strong>; Heidari A, MD; Johnson R, MD; Pearlman J, MD PhD; Sanchez N, MS IV.",
      venue: "58th National Annual Coccidioidomycosis Study Group · Phoenix, AZ",
      year: "Apr 2014",
      eyebrow: "First Author"
    },
    {
      title: "Cryptogenic Organizing Pneumonia with Concomitant IgA Nephropathy: A Possible Pathophysiologic Relationship?",
      authors: "Yaghoubian S, MD; <strong>Cohen A, MD</strong>.",
      venue: "American College of Physicians Conference · Marina Del Rey, CA",
      year: "Nov 2013",
      eyebrow: "Case Presentation"
    },
    {
      title: "Tunneled Hemodialysis Catheter Placement by Interventional Radiology vs. General Surgery: A Morbidity, Mortality, and Cost Analysis in a Community Hospital",
      authors: "<strong>Cohen A, MD</strong>; Sarani S, MD; Yaghoubian S, MD; Heidari A, MD; Benson C, MSIII; Khan A, MSIII; Chu J, MSIII; Arabyan M, MSIII.",
      venue: "UCLA Solomon Scholar Research Conference",
      year: "Jun 2013",
      eyebrow: "First Author"
    },
    {
      title: "Voriconazole-Induced Photodermatitis in Refractory CNS Coccidioidomycosis Patients: A Retrospective Descriptive Study",
      authors: "Belay A, MD; Heidari A, MD; <strong>Cohen A, MD</strong>.",
      venue: "UCLA / Kern Medical Center Research Week",
      year: "Mar 2013",
      eyebrow: "Clinical Research"
    },
    {
      title: "Impact of Dobutamine Stress Echo versus Nuclear Medicine Cardiac Stress Testing at a Medium-Sized Community Hospital",
      authors: "Chopra S, MD; Pearlman J, MD; <strong>Cohen A, MD</strong>; Dao P, MSIII; Khan A, MSIII; Arabyan M, MSIII; Arafeh M, MSIII; Dajani L, MSIII; Fellows Z, MSIII; Phung T, MSIII; Trinh R, MSIII.",
      venue: "UCLA / Kern Medical Center Research Week",
      year: "Mar 2013",
      eyebrow: "Outcomes Research"
    }
  ],

  lectures: [
    {
      title: "Lung Cancer Screening - Updates",
      authors: "4th Annual Henry Ford Cancer Thoracic Multidisciplinary Symposium",
      venue: "The Dearborn Inn · Dearborn, Michigan",
      year: "Nov 2026",
      eyebrow: "Invited Lecture"
    },
    {
      title: "Sedation in Bronchoscopy",
      authors: "Henry Ford Health Pulmonary and Critical Care Boot Camp · Hands-on simulation training in chest tubes, intubation, thoracentesis, and bronchoscopy for incoming Michigan fellows",
      venue: "Henry Ford Health · Detroit, Michigan",
      year: "Jul 2026",
      eyebrow: "Invited Faculty"
    },
    {
      title: "Lung Cancer Screening - Successful Story of a Centralized Program",
      authors: "3rd Annual Henry Ford Cancer Thoracic Multidisciplinary Symposium",
      venue: "The Henry Hotel · Dearborn, Michigan",
      year: "Nov 2025",
      eyebrow: "Invited Lecture"
    },
    {
      title: "Bilateral BLVR – Who, What, Where, When, How?",
      authors: "8th Annual Conference of the American Association for Bronchology and Interventional Pulmonology (AABIP 2025)",
      venue: "JW Marriott · Austin, Texas",
      year: "Aug 2025",
      eyebrow: "Invited Lecture"
    },
    {
      title: "Sedation in Bronchoscopy",
      authors: "Henry Ford Health Pulmonary and Critical Care Boot Camp · Hands-on simulation training in chest tubes, intubation, thoracentesis, and bronchoscopy for incoming Michigan fellows",
      venue: "Henry Ford Health · Detroit, Michigan",
      year: "Jul 2025",
      eyebrow: "Invited Faculty"
    },
    {
      title: "Sedation in Bronchoscopy",
      authors: "Henry Ford Health Pulmonary and Critical Care Boot Camp · Hands-on simulation training in chest tubes, intubation, thoracentesis, and bronchoscopy for incoming Michigan fellows",
      venue: "Henry Ford Health · Detroit, Michigan",
      year: "Jul 2023",
      eyebrow: "Invited Faculty"
    },
    {
      title: "Sedation in Bronchoscopy",
      authors: "Henry Ford Health Pulmonary and Critical Care Boot Camp · Hands-on simulation training in chest tubes, intubation, thoracentesis, and bronchoscopy for incoming Michigan fellows",
      venue: "Henry Ford Health · Detroit, Michigan",
      year: "Jul 2022",
      eyebrow: "Invited Faculty"
    },
    {
      title: "Sedation in Bronchoscopy",
      authors: "Henry Ford Health Pulmonary and Critical Care Boot Camp · Hands-on simulation training in chest tubes, intubation, thoracentesis, and bronchoscopy for incoming Michigan fellows",
      venue: "Henry Ford Health · Detroit, Michigan",
      year: "Jul 2021",
      eyebrow: "Invited Faculty"
    },
    {
      title: "Sedation in Bronchoscopy",
      authors: "Henry Ford Health Pulmonary and Critical Care Boot Camp · Hands-on simulation training in chest tubes, intubation, thoracentesis, and bronchoscopy for incoming Michigan fellows",
      venue: "Virtual Meeting · Detroit, Michigan",
      year: "Jul 2020",
      eyebrow: "Invited Faculty"
    },
    {
      title: "Lung Cancer Screening — How to Implement a Successful Program",
      authors: "Invited Grand Rounds & Programmatic Seminar",
      venue: "University of California, Irvine · Irvine, California",
      year: "Apr 2019",
      eyebrow: "Invited Lecture"
    },
    {
      title: "Pulmonary Embolism — An Evidence-Based Update on the Approach to Submassive PE",
      authors: "Invited Clinical Lecture",
      venue: "VA Loma Linda Healthcare System · Loma Linda, California",
      year: "May 2018",
      eyebrow: "Invited Lecture"
    },
    {
      title: "A Review of Bronchoscopic Lung Volume Reduction",
      authors: "Invited Subspecialty Lecture",
      venue: "MD Anderson Cancer Center · Houston, Texas",
      year: "Nov 2017",
      eyebrow: "Invited Lecture"
    }
  ],

  teaching: [
    {
      role: "Director, Interventional Pulmonology",
      institution: "Henry Ford Health",
      period: "2024 – Present",
      description: "Lead clinical operations, procedural strategy, and multidisciplinary program growth for Interventional Pulmonology across Henry Ford Health, advancing minimally invasive airway, pleural, and robotic bronchoscopy care."
    },
    {
      role: "Medical Director, Lung Cancer Screening",
      institution: "Henry Ford Health",
      period: "2024 – Present",
      description: "Manage a multi-system centralized lung cancer screening program with APPs, nurse navigators, and administrative staff to deliver seamless screening access for eligible patients and expeditiously manage concerning findings."
    },
    {
      role: "Director, Advanced Therapeutic Procedures",
      institution: "Henry Ford Health",
      period: "2021 – 2024",
      description: "Ensured operational productivity and effectiveness across operating room and interventional pulmonology therapeutic procedures, developed standardized protocols, and co-launched the BLVR program in 2019."
    },
    {
      role: "Resident Critical Care Conference Coordinator",
      institution: "Loma Linda University Medical Center",
      period: "Dec 2016 – Jul 2017",
      description: "Organized and delivered bi-weekly one-hour lectures for residents rotating in the medical ICU covering ventilator management, post-cardiac arrest care, sedation, hemodynamics, vasopressors, and sepsis."
    },
    {
      role: "Resident Ultrasound Course Teaching Faculty",
      institution: "Loma Linda University Medical Center",
      period: "Jul 2016",
      description: "Hands-on faculty for a full-day point-of-care ultrasound course training over 100 incoming multi-specialty residents in live-model echocardiography, lung ultrasound, vascular access, and eFAST."
    },
    {
      role: "Internal Medicine Chief Resident (PGY-3)",
      institution: "UCLA / Kern Medical Center",
      period: "Jul 2014 – Jul 2015",
      description: "Led resident education, clinical advocacy, and administration—bridging resident staff, attending faculty, and hospital operations while managing inpatient and outpatient schedules."
    },
    {
      role: "Resident Coordinator, ICU Simulation Lab",
      institution: "UCLA / Kern Medical Center",
      period: "Apr 2013 – Jul 2015",
      description: "Programmed and facilitated high-fidelity ACLS and critical care scenarios on advanced simulation platforms covering airway management, defibrillation, and rhythm analysis."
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
      description: "Proctored, graded, and delivered structured formative feedback on clinical exams evaluating history-taking and focused physical examination technique."
    }
  ]
};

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
// Announcement Bar, Sticky Nav Transition & Floating Back-to-Top
// ==========================================================================

const announcementBar = document.getElementById("announcement-bar");
const announcementClose = document.getElementById("announcement-close");
const siteHeader = document.getElementById("site-header");
const floatingTopBtn = document.getElementById("floating-top-btn");
const mobileNavToggle = document.getElementById("nav-mobile-toggle");
const mobileNavDrawer = document.getElementById("mobile-nav-drawer");

if (announcementClose && announcementBar) {
  announcementClose.addEventListener("click", () => {
    announcementBar.classList.add("is-hidden");
    siteHeader.classList.add("no-announce");
  });
}

function handleScroll() {
  const y = window.scrollY;
  siteHeader.classList.toggle("is-scrolled", y > 40);
  floatingTopBtn.classList.toggle("is-visible", y > 420);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

floatingTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

mobileNavToggle.addEventListener("click", () => {
  const isOpen = mobileNavDrawer.classList.toggle("is-open");
  mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileNavDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNavDrawer.classList.remove("is-open");
    mobileNavToggle.setAttribute("aria-expanded", "false");
  });
});

// Print CV action
document.querySelectorAll("[data-action='print-cv']").forEach((btn) => {
  btn.addEventListener("click", () => window.print());
});

// ==========================================================================
// Hero Carousel
// ==========================================================================

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");
const heroPrev = document.getElementById("hero-prev");
const heroNext = document.getElementById("hero-next");
let activeSlide = 0;
let heroTimer = null;

function setHeroSlide(index) {
  activeSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
  heroDots.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === activeSlide);
    dot.setAttribute("aria-selected", String(i === activeSlide));
  });
}

function resetHeroTimer() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => setHeroSlide(activeSlide + 1), 7500);
}

heroPrev.addEventListener("click", () => {
  setHeroSlide(activeSlide - 1);
  resetHeroTimer();
});

heroNext.addEventListener("click", () => {
  setHeroSlide(activeSlide + 1);
  resetHeroTimer();
});

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    setHeroSlide(Number(dot.dataset.slide));
    resetHeroTimer();
  });
});

resetHeroTimer();

// ==========================================================================
// Clinical Services Tabs & Grid
// ==========================================================================

let activeServiceTab = "all";

function renderServices() {
  const container = document.getElementById("services-grid");
  const cards = [];

  if (activeServiceTab === "all" || activeServiceTab === "diagnostic") {
    cards.push(`
      <article class="explore-card ${activeServiceTab === "diagnostic" ? "explore-card-full" : ""}">
        <div class="tier-eyebrow">Minimally Invasive Diagnostics</div>
        <h3 class="explore-card-title">Diagnostic Procedures</h3>
        <ul class="service-list">
          ${CV_DATA.diagnosticProcedures.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>
    `);
  }

  if (activeServiceTab === "all" || activeServiceTab === "therapeutic") {
    cards.push(`
      <article class="explore-card ${activeServiceTab === "therapeutic" ? "explore-card-full" : ""}">
        <div class="tier-eyebrow">Therapeutic Airway Center</div>
        <h3 class="explore-card-title">Therapeutic Interventions</h3>
        <ul class="service-list">
          ${CV_DATA.therapeuticProcedures
            .map(
              (item) => `
              <li>
                ${escapeHtml(item.name)}
                ${
                  item.subitems
                    ? `<div class="service-subitems">${item.subitems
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

  if (activeServiceTab === "all" || activeServiceTab === "diseases") {
    cards.push(`
      <article class="explore-card explore-card-full">
        <div class="tier-eyebrow">Subspecialty Focus</div>
        <h3 class="explore-card-title">Expertise in Lung &amp; Pleural Diseases</h3>
        <ul class="service-list">
          ${CV_DATA.lungDiseases
            .map(
              (item) => `
              <li>
                ${escapeHtml(item.name)}
                ${
                  item.subitems
                    ? `<div class="service-subitems">${item.subitems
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

  container.innerHTML = cards.join("");
}

function setServiceTab(tab) {
  activeServiceTab = tab;
  document.querySelectorAll("[data-service-tab]").forEach((btn) => {
    const active = btn.dataset.serviceTab === tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderServices();
}

document.querySelectorAll("[data-service-tab]").forEach((btn) => {
  btn.addEventListener("click", () => setServiceTab(btn.dataset.serviceTab));
});

// Quick links from two-up tiles directly select the right service tab
document.querySelectorAll("[data-jump-service]").forEach((link) => {
  link.addEventListener("click", () => {
    setServiceTab(link.dataset.jumpService);
  });
});

// ==========================================================================
// Scholarly Work Tabs & Filter
// ==========================================================================

let activeScholarlyTab = "publications";
const scholarlySearchInput = document.getElementById("scholarly-search-input");

function renderCitationRow(item) {
  return `
      <article class="citation-row">
        <div>
          <div class="citation-eyebrow-row">
            ${item.eyebrow ? `<span class="tier-eyebrow" style="margin-bottom:0">${escapeHtml(item.eyebrow)}</span>` : ""}
            <span class="citation-venue">${escapeHtml(item.venue)}</span>
          </div>
          <h3 class="citation-title">${escapeHtml(item.title)}</h3>
          <p class="citation-authors">${item.authors}</p>
        </div>
        <div class="citation-year">${escapeHtml(item.year)}</div>
      </article>
    `;
}

function renderScholarly() {
  const listEl = document.getElementById("scholarly-rows");
  const query = scholarlySearchInput.value.trim().toLowerCase();

  let source = CV_DATA.publications;
  if (activeScholarlyTab === "abstracts") source = CV_DATA.abstracts;
  if (activeScholarlyTab === "lectures") source = CV_DATA.lectures;

  const filtered = source.filter((item) => {
    if (!query) return true;
    const hay = `${item.title} ${item.authors} ${item.venue} ${item.year} ${item.eyebrow || ""}`.toLowerCase();
    return hay.includes(query);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="citation-row">
        <div>
          <div class="citation-authors">No matching entries for "${escapeHtml(scholarlySearchInput.value.trim())}".</div>
        </div>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(renderCitationRow).join("");
}

function renderScholarlyPrintAll() {
  const printEl = document.getElementById("scholarly-print-all");
  if (!printEl) return;

  const sections = [
    { heading: `Peer-Reviewed Publications (${CV_DATA.publications.length})`, items: CV_DATA.publications },
    { heading: `Abstracts & Presentations (${CV_DATA.abstracts.length})`, items: CV_DATA.abstracts },
    { heading: `Invited Lectures (${CV_DATA.lectures.length})`, items: CV_DATA.lectures }
  ];

  printEl.innerHTML = sections
    .map(
      (sec) => `
      <div class="print-scholarly-group">
        <h3 class="print-subheading">${escapeHtml(sec.heading)}</h3>
        <div class="citation-rows">
          ${sec.items.map(renderCitationRow).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function setScholarlyTab(tab) {
  activeScholarlyTab = tab;
  document.querySelectorAll("[data-scholarly-tab]").forEach((btn) => {
    const active = btn.dataset.scholarlyTab === tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderScholarly();
}

document.querySelectorAll("[data-scholarly-tab]").forEach((btn) => {
  btn.addEventListener("click", () => setScholarlyTab(btn.dataset.scholarlyTab));
});

scholarlySearchInput.addEventListener("input", renderScholarly);

// Expand Clinical Services to "all" automatically during print, then restore
let savedServiceTabBeforePrint = null;

window.addEventListener("beforeprint", () => {
  savedServiceTabBeforePrint = activeServiceTab;
  if (activeServiceTab !== "all") {
    activeServiceTab = "all";
    renderServices();
  }
});

window.addEventListener("afterprint", () => {
  if (savedServiceTabBeforePrint && savedServiceTabBeforePrint !== activeServiceTab) {
    activeServiceTab = savedServiceTabBeforePrint;
    renderServices();
  }
  savedServiceTabBeforePrint = null;
});

// ==========================================================================
// Teaching & Leadership Grid
// ==========================================================================

function renderTeaching() {
  const grid = document.getElementById("teaching-grid");
  grid.innerHTML = CV_DATA.teaching
    .map(
      (item) => `
      <article class="teaching-card">
        <span class="teaching-period">${escapeHtml(item.period)}</span>
        <h3 class="teaching-role">${escapeHtml(item.role)}</h3>
        <div class="teaching-org">${escapeHtml(item.institution)}</div>
        <p class="teaching-desc">${escapeHtml(item.description)}</p>
      </article>
    `
    )
    .join("");
}

// ==========================================================================
// Click-to-Play YouTube Video Facade (youtube-nocookie.com inline swap)
// ==========================================================================

document.querySelectorAll(".about-video-frame[data-youtube-id]").forEach((frame) => {
  const trigger = frame.querySelector(".video-facade");
  const videoId = frame.dataset.youtubeId;
  if (!trigger || !videoId) return;

  trigger.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = "Introductory video — Avi Cohen, MD";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    frame.innerHTML = "";
    frame.appendChild(iframe);
  });
});

// Initialize
renderServices();
renderScholarly();
renderScholarlyPrintAll();
renderTeaching();
