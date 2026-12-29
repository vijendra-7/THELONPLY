/* =========================================================
   THELON PLY™ — Lean 1 Storefront & Plywood Specification App
   NOTE: Product photos below are temporarily referenced from
   vorsen.com.au/collections/new per request for previewing.
   Replace with licensed/owned photography before public launch.
   ========================================================= */

const BAG_STORAGE_KEY = "thelonply_quote_bag_v3_inr";
const WHATSAPP_NUMBER = "919898413072";

/* ---------- Hero Editorial Carousel Slides ---------- */

const HERO_DURATION = 5500;

const HERO_SLIDES = [
  {
    num: "01",
    tab: "Foundation",
    eyebrow: "IS:710 · Architectural Plywood",
    title: "Quiet foundation\nof warm interiors.",
    body: "Sculptural seating, kitchens, and wardrobes begin with honest engineering—cross-laminated, calibrated, and batch-tested in Palanpur.",
    ctaPrimary: { label: "Explore Grades", href: "#grades" },
    ctaSecondary: { label: "Request Samples", href: "#samples" },
    chipTitle: "Signature · Gurjan MR 303",
    chipMeta: "30-Year Warranty · IS:710",
    bg: "#EAE3D8",
    image: "images/journal-2.jpg",
    alt: "Sunlit limewash living room with curved oak plywood credenza",
    chipIcon: `<div class="ply-chip-bar ply-edge-pattern" aria-hidden="true"></div>`,
  },
  {
    num: "02",
    tab: "Monsoon Proof",
    eyebrow: "Club Pro · PF 710 BWP Grade",
    title: "Steady through\nevery monsoon.",
    body: "Phenol weather bonding protects kitchens, wardrobes, and damp walls against swelling, steam, and seasonal humidity shifts.",
    ctaPrimary: { label: "View Moisture Proof", href: "#quality" },
    ctaSecondary: { label: "Explore Grades", href: "#grades" },
    chipTitle: "Club Pro · PF 710 BWP",
    chipMeta: "25-Year Warranty · All-Season",
    bg: "#ECE6DC",
    image: "images/birch-water-proof.jpg",
    alt: "Water droplets beading on sealed honey birch plywood",
    chipIcon: `<div class="hero-mini-bars" aria-hidden="true"><span></span><span></span><span></span></div>`,
  },
  {
    num: "03",
    tab: "Thickness Guide",
    eyebrow: "6 · 9 · 12 · 18 · 25 mm Calibrated",
    title: "Five thicknesses.\nZero guesswork.",
    body: "Match every carpentry application—from 6 mm wardrobe backs to 25 mm spanning tabletops—with consistent millimetre tolerance.",
    ctaPrimary: { label: "Thickness Guide", href: "#thickness" },
    ctaSecondary: { label: "Compare Grades", href: "#grades" },
    chipTitle: "Calibrated Tolerance",
    chipMeta: "6 · 9 · 12 · 18 · 25 mm",
    bg: "#F2EDE5",
    image: "images/journal-1.jpg",
    alt: "Stepped birch plywood samples with brushed brass caliper",
    chipIcon: `<div class="hero-mm-scale" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>`,
  },
  {
    num: "04",
    tab: "Lifetime Shield",
    eyebrow: "Architect · Gurjan PF 710 · Type AA",
    title: "Termite protected.\nBacked for life.",
    body: "Deep core preservative treatment, gap-free auto core composing, and lab verification in every batch leaving our Palanpur showroom.",
    ctaPrimary: { label: "Inquire on WhatsApp", href: "https://wa.me/919898413072?text=Hello%20THELON%20PLY%2C%20I%20would%20like%20to%20inquire%20about%20your%20plywood%20grades.", external: true },
    ctaSecondary: { label: "Visit Showroom", href: "#showroom" },
    chipTitle: "Architect · Type AA",
    chipMeta: "Lifetime Warranty · Batch Tested",
    bg: "#EAE3D8",
    image: "images/journal-3.jpg",
    alt: "Vertical-grain honey birch kitchen cabinetry beside misty window",
    chipIcon: `<div class="ply-chip-bar ply-edge-pattern" aria-hidden="true"></div>`,
  },
];

/* ---------- Real Product Collection (Vorsen New Arrivals preview) ---------- */

const PRODUCTS = [
  {
    id: "roca-dining-stool",
    name: "Roca Dining Stool",
    category: "Stools",
    tag: "New",
    price: 12900,
    wasPrice: 14500,
    finish: "Brown",
    suggestedCore: "18 mm Club Pro PF 710",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/RocaDiningStool-Brown.png?v=1792993329",
    description: "Compact architectural dining stool balancing clean curves with everyday structural warmth.",
  },
  {
    id: "roca-bar-stool",
    name: "Roca Bar Stool",
    category: "Stools",
    tag: "New",
    price: 18500,
    wasPrice: 20500,
    finish: "Mocha",
    suggestedCore: "18 mm Club Pro PF 710",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/RocaBarStool-Mocha.png?v=1792477731",
    description: "Elevated counter silhouette finished in muted mocha tones suited for calm kitchen islands.",
  },
  {
    id: "forma-side-table",
    name: "Forma Side Table",
    category: "Tables",
    tag: "Featured",
    price: 27500,
    wasPrice: 30500,
    finish: "Oatmeal",
    suggestedCore: "25 mm Signature MR 303",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/FormaSideTable-Oatmeal1.png?v=1797461911",
    description: "Sculpted pedestal side table in soft oatmeal matte finish, ideal beside quiet lounge seating.",
  },
  {
    id: "rowan-side-table",
    name: "Rowan Side Table",
    category: "Tables",
    tag: "",
    price: 28200,
    wasPrice: 31500,
    finish: "Green",
    suggestedCore: "25 mm Architect PF 710",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/RowanSideTable-Green.png?v=1784087777",
    description: "Low accent table offering understated color depth and clean architectural joinery.",
  },
  {
    id: "rowan-coffee-table",
    name: "Rowan Coffee Table",
    category: "Tables",
    tag: "Featured",
    price: 46900,
    wasPrice: 52000,
    finish: "Brown",
    suggestedCore: "25 mm Signature Gurjan",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/RowanCoffeeTable-Brown_01a5fc20-2b11-486f-a862-4099e90a30be.png?v=1784184751",
    description: "Grounded centerpiece coffee table showcasing generous flat planes and warm timber depth.",
  },
  {
    id: "evie-chair",
    name: "Evie Chair",
    category: "Seating",
    tag: "New",
    price: 28200,
    wasPrice: 31500,
    finish: "Camel Fabric",
    suggestedCore: "12–18 mm Club Pro",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/EvieChair-CamelFabric-2.jpg?v=1787289528",
    description: "Softly tailored camel armchair pairing airy minimalist proportions with inviting tactile comfort.",
  },
  {
    id: "malone-chair",
    name: "Malone Chair",
    category: "Seating",
    tag: "",
    price: 23900,
    wasPrice: 26500,
    finish: "Mushroom",
    suggestedCore: "18 mm Agni MR 303",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/MaloneChair-Mushroom.png?v=1793079132",
    description: "Neutral mushroom upholstery crafted for unhurried dining rooms and quiet studio corners.",
  },
  {
    id: "malone-kitchen-stool",
    name: "Malone Kitchen Stool",
    category: "Stools",
    tag: "",
    price: 27500,
    wasPrice: 30500,
    finish: "Sand PU",
    suggestedCore: "18 mm Club Pro PF 710",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/MaloneBarStool-SandPU_c57680f5-b092-4337-9218-9f1ecce55099.png?v=1793164017",
    description: "Clean kitchen counter height stool in sand tone, built to complement pale timber millwork.",
  },
  {
    id: "malone-bar-stool",
    name: "Malone Bar Stool",
    category: "Stools",
    tag: "",
    price: 28900,
    wasPrice: 32000,
    finish: "Sand PU",
    suggestedCore: "18 mm Club Pro PF 710",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/MaloneBarStool-SandPU.png?v=1793160912",
    description: "Full bar height edition echoing Malone’s quiet minimalist frame and wipe-clean surface.",
  },
  {
    id: "piccolo-kitchen-stool",
    name: "Piccolo Kitchen Stool",
    category: "Stools",
    tag: "",
    price: 32900,
    wasPrice: 36500,
    finish: "Chocolate Velvet",
    suggestedCore: "18 mm Signature MR 303",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/PiccoloKitchenStool-ChocolateVelvet2.jpg?v=1787624032",
    description: "Slender dark timber frame with a refined chocolate seat suited to warm architectural kitchens.",
  },
  {
    id: "piccolo-bar-stool",
    name: "Piccolo Bar Stool",
    category: "Stools",
    tag: "",
    price: 34900,
    wasPrice: 38900,
    finish: "Sand PU",
    suggestedCore: "18 mm Signature MR 303",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/PiccoloBarStool-SandPU2.jpg?v=1787624213",
    description: "Pale oak-toned bar stool with whisper-thin lines and poised Nordic proportion.",
  },
  {
    id: "elio-upholstered-chair",
    name: "Elio Upholstered Chair",
    category: "Seating",
    tag: "New",
    price: 34200,
    wasPrice: 37900,
    finish: "Warm Taupe",
    suggestedCore: "12–18 mm Architect PF 710",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/ElioChair-Upholstered.png?v=1793065957",
    description: "Generous curved backrest wrapped in soft neutral upholstery for timeless dining comfort.",
  },
];

/* ---------- Four Real THELON PLY™ Grades ---------- */

const GRADES = [
  {
    id: "grade-agni",
    name: "Agni",
    spec: "MR 303 Grade",
    warranty: "20-Year Warranty",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/MaloneBarStool-SandPU_c57680f5-b092-4337-9218-9f1ecce55099.png?v=1793164017",
    desc: "Moisture-resistant MR 303 plywood with auto core composer and scarf-jointed panels for everyday cabinetry & partitions.",
  },
  {
    id: "grade-club-pro",
    name: "Club Pro",
    spec: "PF 710 · IS:710",
    warranty: "25-Year Warranty",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/PiccoloBarStool-SandPU2.jpg?v=1787624213",
    desc: "Boiling-water-resistant BWP panel engineered for modular kitchens, full-height wardrobes, and humid monsoons.",
  },
  {
    id: "grade-signature",
    name: "Signature",
    spec: "Gurjan MR 303",
    warranty: "30-Year Warranty",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/RowanCoffeeTable-Brown_01a5fc20-2b11-486f-a862-4099e90a30be.png?v=1784184751",
    desc: "Gurjan veneer face crafted for termite resistance, lasting flatness, and warm living room focal furniture.",
  },
  {
    id: "grade-architect",
    name: "Architect",
    spec: "Gurjan PF 710 · Type AA",
    warranty: "Lifetime Warranty",
    image: "https://cdn.shopify.com/s/files/1/0139/5552/files/ElioChair-Upholstered.png?v=1793065957",
    desc: "Flagship high-density structural sheet built for heirloom homes, reception counters, and commercial studios.",
  },
];

/* ---------- Interactive Thickness Guide ---------- */

const THICKNESS_DATA = {
  6: {
    image: "images/ply-6mm.jpg",
    plies: "CALIBRATED CROSS-GRAIN",
    value: "6.0 MM",
    badge: "Backing & Finishing",
    title: "6 mm — Backs & Drawer Bottoms",
    desc: "Lightweight calibrated panels ideal for wardrobe back sheets, cabinet backs, and smooth drawer bottoms.",
    recommended: "Agni MR 303",
    spaces: "Wardrobe backs, drawer bottoms",
  },
  9: {
    image: "images/ply-9mm.jpg",
    plies: "CALIBRATED CROSS-GRAIN",
    value: "9.0 MM",
    badge: "Light Structural",
    title: "9 mm — Partitions & Panels",
    desc: "Balanced stiffness for light slatted partitions, drawer bases, and decorative interior wall panelling.",
    recommended: "Agni / Club Pro",
    spaces: "Partitions, panelling, drawer bases",
  },
  12: {
    image: "images/ply-12mm.jpg",
    plies: "CALIBRATED CROSS-GRAIN",
    value: "12.0 MM",
    badge: "Interior Millwork",
    title: "12 mm — Shelves & Drawer Sides",
    desc: "Dependable load stability for internal cupboard shelves, drawer sides, and cabinet dividers.",
    recommended: "Club Pro PF 710",
    spaces: "Kitchens, internal storage",
  },
  18: {
    image: "images/ply-18mm.jpg",
    plies: "CALIBRATED CROSS-GRAIN",
    value: "18.0 MM",
    badge: "Most Used Interior Grade",
    title: "18 mm — Wardrobes & Kitchens",
    desc: "The architectural workhorse for full wardrobes, modular kitchens, bed frames, and structural furniture carcasses.",
    recommended: "Club Pro PF 710 / Signature",
    spaces: "Bedrooms, kitchens, living rooms",
  },
  25: {
    image: "images/ply-25mm.jpg",
    plies: "HIGH-DENSITY CORE",
    value: "25.0 MM",
    badge: "Heavy-Duty Commercial",
    title: "25 mm — Tabletops & Counters",
    desc: "Maximum bending strength for executive desks, reception counters, dining tops, and high-traffic commercial interiors.",
    recommended: "Signature / Architect PF 710",
    spaces: "Offices, dining, flagship retail",
  },
};

/* ---------- Qualitative Moisture Comparison & 6 Pillars ---------- */

const MOISTURE_CARDS = [
  {
    name: "THELON PLY™",
    status: "Dimensionally stable",
    fillWidth: "96%",
    color: "#C19769",
    featured: true,
    note: "Cross-laminated phenol bonding resists swelling, delamination, and seasonal monsoon humidity.",
  },
  {
    name: "Regular Plywood",
    status: "Moderate hold",
    fillWidth: "60%",
    color: "#C9B79F",
    featured: false,
    note: "Gradual edge moisture absorption under prolonged kitchen steam or coastal weather shifts.",
  },
  {
    name: "Low-Grade Plywood",
    status: "Absorbs quickly",
    fillWidth: "28%",
    color: "#CFC4B4",
    featured: false,
    note: "Rapid water absorption weakens core glue lines and causes noticeable swelling and edge splitting.",
  },
];

const PILLARS = [
  [
    "01",
    "Auto Core Composer",
    "Uniform core density with zero hidden air gaps for reliable screw-holding grip.",
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5L12 21l9-4.5"/></svg>`,
  ],
  [
    "02",
    "Scarf-Jointed Panels",
    "Precision angled joints that keep tall wardrobe shutters and doors flat and true.",
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M10 19l4-14"/></svg>`,
  ],
  [
    "03",
    "Phenol Weather Bonding",
    "Engineered to hold steady across summer heat, humid monsoons, and winter air.",
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11z"/></svg>`,
  ],
  [
    "04",
    "Termite & Borer Shield",
    "Deep preservative treatment protecting interior frames for decades of calm use.",
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
  ],
  [
    "05",
    "Satin Smooth Calibration",
    "Even mm tolerance ready for veneer, laminate, PU coating, or natural plant oil.",
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="18" height="10" rx="1"/><path d="M7 7v4M11 7v3M15 7v4M19 7v3"/></svg>`,
  ],
  [
    "06",
    "Batch Lab-Tested",
    "Every production run verified for density, moisture stability, and bonding strength.",
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 18l-5-9V3"/><path d="M7 15h10"/></svg>`,
  ],
];

/* ---------- Journal Essays ---------- */

const JOURNAL = [
  {
    id: "thickness-guide-essay",
    date: "Guide 01 · Specification",
    title: "Choosing the right millimetre before carpentry begins",
    excerpt: "Why matching 6, 9, 12, 18, and 25 mm sheets correctly prevents sagging shelves and wasted budget.",
    image: "images/journal-1.jpg",
    alt: "Stepped birch plywood samples with brushed brass caliper",
    paragraphs: [
      "Strong interiors depend as much on selecting the right sheet thickness as picking the surface laminate. Using 12 mm where 18 mm is needed leads to door warping; using 25 mm everywhere adds unnecessary weight.",
      "Reserve 6 mm for wardrobe backs and drawer bottoms, 12 mm for internal shelves and drawer sides, 18 mm for structural carcasses and kitchens, and 25 mm for spanning tabletops and reception counters.",
      "Our interactive thickness guide makes it simple to pair every room application with the ideal THELON PLY™ grade before placing your workshop order.",
    ],
  },
  {
    id: "quiet-room-proportions",
    date: "Essay 02 · Architecture",
    title: "Designing rooms with room to breathe",
    excerpt: "Notes on warm timber tones, serene upholstery, and pairing quiet silhouettes with natural daylight.",
    image: "images/journal-2.jpg",
    alt: "Sunlit limewash living room with curved oak plywood credenza",
    paragraphs: [
      "Calm interiors rarely come from filling every wall. Stillness emerges when carefully crafted silhouettes sit lightly against generous alabaster surfaces and soft morning shadows.",
      "Pair warm oak and Gurjan timber tones with tactile oatmeal, sand, or camel textiles to keep rooms inviting without visual noise.",
      "When structural craftsmanship lives invisibly beneath the surface, every piece ages gracefully for decades.",
    ],
  },
  {
    id: "monsoon-resilience",
    date: "Essay 03 · Durability",
    title: "How plywood endures Indian monsoons",
    excerpt: "Behind phenol weather bonding, auto core composing, and lab-tested moisture stability.",
    image: "images/journal-3.jpg",
    alt: "Honey birch kitchen cabinetry beside misty monsoon window",
    paragraphs: [
      "Seasonal humidity swings test every wooden joint inside kitchens, bathrooms, and ground-floor wardrobes. Poorly composed cores swell first at hidden edges.",
      "By combining gap-free auto core composing with boiling-water-resistant PF 710 bonding, THELON PLY™ maintains flat, tight alignment from summer heat through heavy monsoon months.",
      "Every batch passes laboratory checks before leaving for our Palanpur showroom and partner dealers.",
    ],
  },
];

/* ---------- State ---------- */

const state = {
  category: "All",
  sort: "featured",
  query: "",
  mm: 18,
  heroIdx: 0,
  heroElapsed: 0,
  heroPaused: false,
  selectedFinish: {},
  bag: loadBag(),
  activeProductId: null,
};

function getProductFinishes(p) {
  if (p.finishes) return p.finishes;
  const defaults = [
    { name: p.finish, color: "#BFA080", filter: "none" },
    { name: "Oatmeal Linen", color: "#E6DED1", filter: "saturate(0.38) brightness(1.08)" },
    { name: "Smoked Walnut", color: "#5A4332", filter: "brightness(0.76) contrast(1.08)" },
  ];
  return defaults;
}

function getActiveFinish(p) {
  const list = getProductFinishes(p);
  return list[state.selectedFinish[p.id] || 0] || list[0];
}

let heroTimer = null;

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(BAG_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(state.bag));
  } catch {
    // ignore
  }
}

function formatPrice(val) {
  if (val === null || val === undefined) return "Quote";
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
}

/* ---------- Toast ---------- */

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
}

/* ---------- Rendering ---------- */

function renderHeroCarousel() {
  const slidesMount = document.getElementById("heroSlides");
  slidesMount.innerHTML = HERO_SLIDES.map(
    (s, idx) => `
    <div class="hero-slide ${idx === state.heroIdx ? "is-active" : ""}" aria-hidden="${idx !== state.heroIdx}">
      <div class="hero-copy">
        <div class="hero-eyebrow-row hero-lift">
          <span class="hero-num">${s.num}</span>
          <span class="hero-rule" aria-hidden="true"></span>
          <span>${s.eyebrow}</span>
        </div>

        <div class="hero-heading-group hero-lift">
          ${idx === 0 ? `<h1>${s.title}</h1>` : `<h2 class="hero-slide-h">${s.title}</h2>`}
          <p class="hero-lead">${s.body}</p>
        </div>

        <div class="hero-ctas hero-lift">
          <a href="${s.ctaPrimary.href}" ${s.ctaPrimary.external ? 'target="_blank" rel="noopener noreferrer"' : ""} class="btn-primary">${s.ctaPrimary.label}</a>
          <a href="${s.ctaSecondary.href}" class="link-underline">${s.ctaSecondary.label}</a>
        </div>
      </div>

      <div class="hero-media" style="background:${s.bg};">
        <img src="${s.image}" alt="${s.alt}" class="hero-photo" />
        <div class="hero-swatch-chip hero-lift">
          ${s.chipIcon}
          <div>
            <strong>${s.chipTitle}</strong>
            <span>${s.chipMeta}</span>
          </div>
        </div>
      </div>
    </div>`
  ).join("");

  renderHeroRail();
  updateHeroProgress();
}

function renderHeroRail() {
  const rail = document.getElementById("heroProgressRail");
  rail.innerHTML = HERO_SLIDES.map(
    (s, idx) => `
    <button type="button" role="tab" aria-selected="${idx === state.heroIdx}" class="hero-rail-btn ${idx === state.heroIdx ? "is-active" : ""}" data-hero-goto="${idx}">
      <div class="hero-rail-label">
        <span>${s.num}</span>
        <span>${s.tab}</span>
      </div>
      <div class="hero-rail-track">
        <div class="hero-rail-fill" id="heroProg-${idx}"></div>
      </div>
    </button>`
  ).join("");

  rail.querySelectorAll("[data-hero-goto]").forEach((btn) => {
    btn.addEventListener("click", () => goToHeroSlide(Number(btn.dataset.heroGoto)));
  });

  const mobLabel = document.getElementById("heroMobLabel");
  const mobCount = document.getElementById("heroMobCount");
  if (mobLabel && mobCount) {
    const activeSlide = HERO_SLIDES[state.heroIdx];
    mobLabel.textContent = `${activeSlide.num} · ${activeSlide.tab}`;
    mobCount.textContent = `${state.heroIdx + 1} / ${HERO_SLIDES.length}`;
  }
}

function updateHeroProgress() {
  HERO_SLIDES.forEach((_, idx) => {
    const bar = document.getElementById(`heroProg-${idx}`);
    if (!bar) return;
    if (idx < state.heroIdx) bar.style.width = "100%";
    else if (idx === state.heroIdx) bar.style.width = `${Math.min(100, (state.heroElapsed / HERO_DURATION) * 100)}%`;
    else bar.style.width = "0%";
  });
}

function goToHeroSlide(index) {
  state.heroIdx = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  state.heroElapsed = 0;

  document.querySelectorAll(".hero-slide").forEach((el, idx) => {
    const active = idx === state.heroIdx;
    el.classList.toggle("is-active", active);
    el.setAttribute("aria-hidden", String(!active));
  });

  renderHeroRail();
  updateHeroProgress();
}

function startHeroAutoplay() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    if (state.heroPaused) return;
    state.heroElapsed += 100;
    if (state.heroElapsed >= HERO_DURATION) {
      goToHeroSlide(state.heroIdx + 1);
    } else {
      updateHeroProgress();
    }
  }, 100);
}

function renderFilterTabs() {
  const cats = ["All", "Seating", "Tables", "Stools"];
  const mount = document.getElementById("filterTabs");
  mount.innerHTML = cats
    .map(
      (cat) => `<button type="button" role="tab" aria-selected="${state.category === cat}" class="filter-tab ${state.category === cat ? "is-active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  mount.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      renderFilterTabs();
      renderProducts();
    });
  });
}

function getFilteredProducts() {
  const q = state.query.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.finish.toLowerCase().includes(q) ||
      p.suggestedCore.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const summary = document.getElementById("searchSummary");
  const countEl = document.getElementById("catalogCount");
  const list = getFilteredProducts();

  if (countEl) {
    countEl.textContent = `${list.length} ${list.length === 1 ? "object" : "objects"}`;
  }

  if (state.query.trim()) {
    summary.hidden = false;
    summary.textContent = `Showing ${list.length} ${list.length === 1 ? "piece" : "pieces"} for “${state.query.trim()}”`;
  } else {
    summary.hidden = true;
  }

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">No matching objects found.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const finishes = getProductFinishes(p);
      const fIdx = state.selectedFinish[p.id] || 0;
      const activeFinish = finishes[fIdx] || finishes[0];
      return `
      <article class="product-card">
        <div class="product-media" data-open-id="${p.id}">
          ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
          <img src="${p.image}" alt="${p.name} in ${activeFinish.name}" loading="lazy" style="filter:${activeFinish.filter};" />
          <button type="button" class="quick-add-btn" data-add-prod="${p.id}">Add to Bag / Quote</button>
        </div>

        <div class="product-swatches" role="group" aria-label="${p.name} finishes">
          ${finishes
            .map(
              (fn, idx) => `
            <button
              type="button"
              class="prod-swatch ${idx === fIdx ? "is-active" : ""}"
              style="--sw-color:${fn.color}"
              data-sw-pid="${p.id}"
              data-sw-idx="${idx}"
              title="${fn.name}"
              aria-label="${fn.name}"
            ></button>`
            )
            .join("")}
          <span class="product-swatch-count">${finishes.length} finishes</span>
        </div>

        <div class="product-info">
          <h3 class="product-title" data-open-id="${p.id}">${p.name}</h3>
          <span class="product-price-group">
            <span class="product-price">${formatPrice(p.price)}</span>
            ${p.wasPrice ? `<span class="product-was">${formatPrice(p.wasPrice)}</span>` : ""}
          </span>
        </div>

        <div class="product-meta">${activeFinish.name} · ${p.category}</div>
      </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-sw-pid]").forEach((dot) => {
    dot.addEventListener("click", (e) => {
      e.stopPropagation();
      state.selectedFinish[dot.dataset.swPid] = Number(dot.dataset.swIdx);
      renderProducts();
    });
  });

  grid.querySelectorAll("[data-open-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-add-prod]")) return;
      openProductModal(el.dataset.openId);
    });
  });

  grid.querySelectorAll("[data-add-prod]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const prod = PRODUCTS.find((x) => x.id === btn.dataset.addProd);
      if (prod) {
        const activeFinish = getActiveFinish(prod);
        addToBag({
          key: `prod::${prod.id}::${activeFinish.name}`,
          name: prod.name,
          subtitle: `${activeFinish.name} · ${prod.category}`,
          price: prod.price,
          image: prod.image,
          filter: activeFinish.filter,
          isGrade: false,
        });
      }
    });
  });
}

function renderCompareTable() {
  const wrap = document.getElementById("compareTableWrap");
  if (!wrap) return;
  const rows = [
    ["Standard", "MR 303", "PF 710 · IS:710", "Gurjan MR 303", "Gurjan PF 710 · Type AA"],
    ["Warranty", "20 Years", "25 Years", "30 Years", "<strong>Lifetime</strong>"],
    ["Moisture Rating", "Moisture Resistant (MR)", "<strong>Boiling-Water Proof (BWP)</strong>", "MR / Sealed", "<strong>Boiling-Water Proof (BWP)</strong>"],
    ["Termite Shield", "Treated", "Treated", "Enhanced", "Full Core Shield"],
    ["Thickness Range", "6 – 18 mm", "6 – 25 mm", "12 – 25 mm", "12 – 25 mm"],
    ["Best For", "Cabinets &amp; partitions", "Kitchens &amp; wardrobes", "Living room furniture", "Commercial &amp; flagship"],
  ];
  wrap.innerHTML = `
    <table class="compare-table" aria-label="Comparison of THELON PLY grades">
      <thead>
        <tr>
          <th>Specification</th>
          <th>Agni</th>
          <th>Club Pro</th>
          <th>Signature</th>
          <th>Architect</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>`;
}

function renderGrades() {
  const mount = document.getElementById("gradesGrid");
  mount.innerHTML = GRADES.map(
    (g) => `
    <article class="grade-card reveal">
      <div class="grade-visual">
        <img src="${g.image}" alt="Application inspired by ${g.name} plywood" loading="lazy" />
        <span class="grade-warranty">${g.warranty}</span>
      </div>
      <div class="grade-title-row">
        <h3>${g.name}</h3>
        <span class="grade-chip ply-edge-pattern" aria-hidden="true"></span>
      </div>
      <div class="grade-spec">${g.spec}</div>
      <p class="grade-desc">${g.desc}</p>
      <button type="button" class="grade-add-btn" data-add-grade="${g.id}">+ Add Grade to Quote</button>
    </article>`
  ).join("");

  mount.querySelectorAll("[data-add-grade]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const g = GRADES.find((x) => x.id === btn.dataset.addGrade);
      if (g) {
        addToBag({
          key: `grade::${g.id}`,
          name: `THELON PLY ${g.name}`,
          subtitle: `${g.spec} · ${g.warranty}`,
          price: null,
          image: null,
          isGrade: true,
        });
      }
    });
  });
}

function renderThickness() {
  const tabs = document.getElementById("mmTabs");
  const keys = [6, 9, 12, 18, 25];
  tabs.innerHTML = keys
    .map(
      (mm) => `<button type="button" role="tab" aria-selected="${state.mm === mm}" class="mm-tab ${state.mm === mm ? "is-active" : ""}" data-mm="${mm}">${mm} mm</button>`
    )
    .join("");

  const info = THICKNESS_DATA[state.mm];
  const mmPhoto = document.getElementById("mmPhoto");
  if (mmPhoto) {
    mmPhoto.src = info.image;
    mmPhoto.alt = `${info.value} European birch plywood cross-section`;
  }
  document.getElementById("mmPlies").textContent = info.plies;
  document.getElementById("mmValue").textContent = info.value;
  document.getElementById("mmBadge").textContent = info.badge;
  document.getElementById("mmTitle").textContent = info.title;
  document.getElementById("mmDesc").textContent = info.desc;
  document.getElementById("mmRecommended").textContent = info.recommended;
  document.getElementById("mmSpaces").textContent = info.spaces;

  tabs.querySelectorAll(".mm-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mm = Number(btn.dataset.mm);
      renderThickness();
    });
  });
}

function renderMoistureAndPillars() {
  document.getElementById("moistureGrid").innerHTML = MOISTURE_CARDS.map(
    (c) => `
    <article class="moisture-card ${c.featured ? "is-featured" : ""}">
      <div class="moisture-top">
        <h3>${c.name}</h3>
        <span class="moisture-status">${c.status}</span>
      </div>
      <div class="moisture-bar-track">
        <div class="moisture-bar-fill" style="width:${c.fillWidth};background:${c.color};"></div>
      </div>
      <p>${c.note}</p>
    </article>`
  ).join("");

  document.getElementById("pillarsGrid").innerHTML = PILLARS.map(
    ([num, title, desc, icon]) => `
    <div class="pillar-cell">
      <div class="pillar-head-row">
        <span class="pillar-icon" aria-hidden="true">${icon}</span>
        <span class="pillar-num">${num}</span>
      </div>
      <h4>${title}</h4>
      <p>${desc}</p>
    </div>`
  ).join("");
}

function renderJournal() {
  const grid = document.getElementById("journalGrid");
  grid.innerHTML = JOURNAL.map(
    (entry) => `
    <button type="button" class="journal-card reveal" data-journal-id="${entry.id}">
      <div class="journal-art"><img src="${entry.image}" alt="${entry.alt}" loading="lazy" /></div>
      <span class="journal-meta">${entry.date}</span>
      <h3>${entry.title}</h3>
      <p class="journal-excerpt">${entry.excerpt}</p>
    </button>`
  ).join("");

  grid.querySelectorAll(".journal-card").forEach((card) => {
    card.addEventListener("click", () => openJournalModal(card.dataset.journalId));
  });
}

/* ---------- Bag & WhatsApp Quote Drawer ---------- */

function addToBag(item) {
  const existing = state.bag.find((i) => i.key === item.key);
  if (existing) existing.qty += 1;
  else state.bag.push({ ...item, qty: 1 });
  saveBag();
  renderBag();
  showToast(`Added ${item.name}`);
  openBag();
}

function buildWhatsAppUrl() {
  if (!state.bag.length) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello THELON PLY, I would like to inquire about your plywood grades.")}`;
  }
  const lines = state.bag.map((i) => {
    const priceNote = i.price !== null ? ` (${formatPrice(i.price * i.qty)})` : " (Quote needed)";
    return `- ${i.qty}× ${i.name} — ${i.subtitle}${priceNote}`;
  });
  const msg = `Hello THELON PLY, I'd like a quote for:\n${lines.join("\n")}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function renderBag() {
  const count = state.bag.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.bag.reduce((sum, i) => sum + (i.price || 0) * i.qty, 0);

  const bagBadge = document.getElementById("bagCount");
  if (bagBadge) {
    bagBadge.textContent = count;
    bagBadge.hidden = count === 0;
  }
  document.getElementById("drawerCount").textContent = `(${count})`;
  const mobBadge = document.getElementById("mobileBagBadge");
  if (mobBadge) {
    mobBadge.textContent = count;
    mobBadge.hidden = count === 0;
  }
  document.getElementById("bagSubtotal").textContent = formatPrice(subtotal);
  const mount = document.getElementById("bagItems");
  const waBtn = document.getElementById("whatsappOrderBtn");
  const clearBtn = document.getElementById("clearBagBtn");
  waBtn.href = buildWhatsAppUrl();

  if (!state.bag.length) {
    waBtn.classList.add("is-disabled");
    waBtn.textContent = "Add items to inquire";
    clearBtn.hidden = true;
    mount.innerHTML = `<p class="bag-empty">Your bag &amp; quote list is empty.</p>`;
    return;
  }

  waBtn.classList.remove("is-disabled");
  waBtn.textContent = "Send Quote via WhatsApp";
  clearBtn.hidden = false;

  mount.innerHTML = state.bag
    .map(
      (item, idx) => `
      <div class="bag-item">
        <div class="bag-thumb">
          ${item.image ? `<img src="${item.image}" alt="${item.name}" style="filter:${item.filter || "none"};" />` : `<div class="bag-thumb-ply ply-edge-pattern"></div>`}
        </div>
        <div>
          <div class="bag-item-top">
            <span class="bag-item-name">${item.name}</span>
            <span class="bag-item-price">${item.price !== null ? formatPrice(item.price * item.qty) : "Quote"}</span>
          </div>
          <p class="bag-item-finish">${item.subtitle}</p>
          <div class="bag-item-actions">
            <div class="qty-control">
              <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="link-underline" data-rm-idx="${idx}">Remove</button>
          </div>
        </div>
      </div>`
    )
    .join("");

  mount.querySelectorAll("[data-qty-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.qtyIdx);
      state.bag[idx].qty += Number(btn.dataset.delta);
      if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
      saveBag();
      renderBag();
    });
  });

  mount.querySelectorAll("[data-rm-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bag.splice(Number(btn.dataset.rmIdx), 1);
      saveBag();
      renderBag();
    });
  });
}

function openBag() {
  document.getElementById("bagBackdrop").hidden = false;
  const drawer = document.getElementById("bagDrawer");
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeBag() {
  document.getElementById("bagBackdrop").hidden = true;
  const drawer = document.getElementById("bagDrawer");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
}

/* ---------- Modals ---------- */

function renderModalSwatches(p) {
  const wrap = document.getElementById("modalSwatches");
  if (!wrap) return;
  const finishes = getProductFinishes(p);
  const fIdx = state.selectedFinish[p.id] || 0;
  wrap.innerHTML = finishes
    .map(
      (fn, idx) => `
      <button
        type="button"
        class="prod-swatch ${idx === fIdx ? "is-active" : ""}"
        style="--sw-color:${fn.color}"
        data-modal-sw="${idx}"
        title="${fn.name}"
        aria-label="${fn.name}"
      ></button>`
    )
    .join("");

  wrap.querySelectorAll("[data-modal-sw]").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.selectedFinish[p.id] = Number(dot.dataset.modalSw);
      const next = getActiveFinish(p);
      const modalImg = document.getElementById("modalImg");
      modalImg.style.filter = next.filter;
      modalImg.alt = `${p.name} in ${next.name}`;
      document.getElementById("modalFinish").textContent = next.name;
      renderModalSwatches(p);
      renderProducts();
    });
  });
}

function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  state.activeProductId = id;
  const activeFinish = getActiveFinish(p);
  const modalImg = document.getElementById("modalImg");
  modalImg.src = p.image;
  modalImg.alt = `${p.name} in ${activeFinish.name}`;
  modalImg.style.filter = activeFinish.filter;
  document.getElementById("modalCategory").textContent = p.category;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalPrice").textContent = p.wasPrice
    ? `${formatPrice(p.price)}  (was ${formatPrice(p.wasPrice)})`
    : formatPrice(p.price);
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalFinish").textContent = activeFinish.name;
  document.getElementById("modalCore").textContent = p.suggestedCore;
  renderModalSwatches(p);
  document.getElementById("productModal").hidden = false;
}

function closeProductModal() {
  document.getElementById("productModal").hidden = true;
}

function openJournalModal(id) {
  const entry = JOURNAL.find((j) => j.id === id);
  if (!entry) return;
  document.getElementById("journalModalMeta").textContent = entry.date;
  document.getElementById("journalModalTitle").textContent = entry.title;
  document.getElementById("journalModalArt").innerHTML = `<img src="${entry.image}" alt="${entry.alt}" />`;
  document.getElementById("journalModalBody").innerHTML = entry.paragraphs.map((p) => `<p>${p}</p>`).join("");
  document.getElementById("journalModal").hidden = false;
}

function closeJournalModal() {
  document.getElementById("journalModal").hidden = true;
}

/* ---------- Scroll Reveal ---------- */

function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Events ---------- */

function bindEvents() {
  const header = document.getElementById("siteHeader");
  const floatingWa = document.querySelector(".floating-wa");
  const progressBar = document.getElementById("scrollProgressBar");
  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    header.classList.toggle("is-scrolled", scrollTop > 12);
    if (floatingWa) floatingWa.classList.toggle("is-visible", scrollTop > 260);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Hero carousel controls, pause on hover, keyboard, touch swipe
  const heroWrap = document.getElementById("heroCarouselWrap");
  document.getElementById("heroPrevBtn").addEventListener("click", () => goToHeroSlide(state.heroIdx - 1));
  document.getElementById("heroNextBtn").addEventListener("click", () => goToHeroSlide(state.heroIdx + 1));

  heroWrap.addEventListener("pointerover", (e) => {
    if (e.target.closest("a, button")) state.heroPaused = true;
  });
  heroWrap.addEventListener("pointerout", (e) => {
    if (e.target.closest("a, button") && !e.relatedTarget?.closest?.("a, button")) {
      state.heroPaused = false;
    }
  });
  heroWrap.addEventListener("focusin", () => { state.heroPaused = true; });
  heroWrap.addEventListener("focusout", () => { state.heroPaused = false; });

  let touchStartX = 0;
  heroWrap.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  heroWrap.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 48) {
      goToHeroSlide(delta < 0 ? state.heroIdx + 1 : state.heroIdx - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (!document.getElementById("productModal").hidden || !document.getElementById("journalModal").hidden) return;
    if (e.key === "ArrowRight") goToHeroSlide(state.heroIdx + 1);
    if (e.key === "ArrowLeft") goToHeroSlide(state.heroIdx - 1);
  });

  // Collapsible grade comparison toggle
  const cmpBtn = document.getElementById("compareToggleBtn");
  const cmpWrap = document.getElementById("compareTableWrap");
  if (cmpBtn && cmpWrap) {
    cmpBtn.addEventListener("click", () => {
      const opening = cmpWrap.hidden;
      cmpWrap.hidden = !opening;
      cmpBtn.setAttribute("aria-expanded", String(opening));
      cmpBtn.textContent = opening ? "Hide comparison ↑" : "Compare all 4 grades ↓";
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  menuBtn.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Search
  const searchBtn = document.getElementById("searchToggleBtn");
  const searchPanel = document.getElementById("searchPanel");
  const searchInput = document.getElementById("searchInput");

  searchBtn.addEventListener("click", () => {
    const isOpen = !searchPanel.hidden;
    searchPanel.hidden = isOpen;
    searchBtn.setAttribute("aria-expanded", String(!isOpen));
    if (!isOpen) searchInput.focus();
  });
  document.getElementById("searchCloseBtn").addEventListener("click", () => {
    searchPanel.hidden = true;
    searchBtn.setAttribute("aria-expanded", "false");
    state.query = "";
    searchInput.value = "";
    renderProducts();
  });
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderProducts();
    if (state.query.trim()) {
      document.getElementById("collection").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  // Sort
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Bag drawer (desktop + mobile bottom tab bar)
  document.getElementById("bagToggleBtn").addEventListener("click", openBag);
  document.getElementById("mobileBagTab")?.addEventListener("click", openBag);
  document.getElementById("bagCloseBtn").addEventListener("click", closeBag);

  // Sync active tab in mobile bottom bar while scrolling
  const mobTabs = document.querySelectorAll(".mob-tab[data-mob-section]");
  if (mobTabs.length && "IntersectionObserver" in window) {
    const sections = ["top", "collection", "grades", "thickness"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            mobTabs.forEach((t) =>
              t.classList.toggle("is-active", t.dataset.mobSection === entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
  document.getElementById("bagBackdrop").addEventListener("click", closeBag);
  document.getElementById("clearBagBtn").addEventListener("click", () => {
    state.bag = [];
    saveBag();
    renderBag();
    showToast("Quote list cleared");
  });

  // Modals
  document.getElementById("modalCloseBtn").addEventListener("click", closeProductModal);
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeProductModal();
  });
  document.getElementById("modalAddBtn").addEventListener("click", () => {
    const prod = PRODUCTS.find((p) => p.id === state.activeProductId);
    if (prod) {
      const activeFinish = getActiveFinish(prod);
      addToBag({
        key: `prod::${prod.id}::${activeFinish.name}`,
        name: prod.name,
        subtitle: `${activeFinish.name} · ${prod.category}`,
        price: prod.price,
        image: prod.image,
        filter: activeFinish.filter,
        isGrade: false,
      });
    }
    closeProductModal();
  });

  document.getElementById("journalCloseBtn").addEventListener("click", closeJournalModal);
  document.getElementById("journalModal").addEventListener("click", (e) => {
    if (e.target.id === "journalModal") closeJournalModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBag();
      closeProductModal();
      closeJournalModal();
    }
  });

  // Two-column sample & project inquiry form -> opens pre-filled WhatsApp
  document.getElementById("sampleForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName").value.trim();
    const phone = document.getElementById("sampleEmail").value.trim();
    const type = document.getElementById("inqType").value;
    const message = `Hello THELON PLY, my name is ${name}.\nInquiry: ${type}\nContact: ${phone}`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    const status = document.getElementById("sampleStatus");
    status.hidden = false;
    status.textContent = `Opening WhatsApp for ${name} — ${type}.`;
    e.target.reset();
    showToast("Opening WhatsApp inquiry");
  });
}

/* ---------- Initialize ---------- */

renderHeroCarousel();
renderFilterTabs();
renderProducts();
renderGrades();
renderCompareTable();
renderThickness();
renderMoistureAndPillars();
renderJournal();
renderBag();
bindEvents();
setupScrollReveal();
startHeroAutoplay();
