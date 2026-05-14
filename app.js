const products = [
  {
    id: "core-engine",
    name: "Core Engine",
    category: "Shared foundation",
    status: "foundation",
    stage: "Build alongside Phase 1",
    accent: "#334155",
    description:
      "The shared local-first engine for profile context, writing tone, generated content history, saved people, notes, tags, action logs, and export/delete controls.",
    folder: "00 - Core Engine",
    health: "Planned structure exists in the LinkedIn Extensions folder",
    next: "Define storage keys, message contracts, action log shape, and data export format."
  },
  {
    id: "profilepilot",
    name: "ProfilePilot",
    category: "Phase 1 MVP",
    status: "build-now",
    stage: "0-8 weeks",
    accent: "#111827",
    description:
      "The first Chrome extension product: LinkedIn profile score, AI headline rewrite, About rewrite, five post ideas, one full post, and tone profile.",
    folder: "01 - ProfilePilot",
    health: "Claude Code handover brief is ready",
    next: "Build the MV3 extension toward the first-score moment: 'Your LinkedIn Profile Score: 63/100'."
  },
  {
    id: "messaging",
    name: "Messaging",
    category: "Phase 2",
    status: "phase",
    stage: "8-16 weeks",
    accent: "#2563eb",
    description:
      "Cold message AI, connection request generator, follow-up generator, goal-based templates, tone controls, and saved snippets.",
    folder: "02 - Messaging",
    health: "Planned for first paid conversions",
    next: "Reuse profile parsing and tone memory from ProfilePilot before building templates."
  },
  {
    id: "relationship-memory",
    name: "Relationship Memory",
    category: "Phase 3",
    status: "phase",
    stage: "4-6 months",
    accent: "#7c3aed",
    description:
      "Saved people, notes, tags, reminders, last-contact date, profile visit memory, and weekly follow-up queue.",
    folder: "03 - Relationship Memory",
    health: "Planned for retention and stickiness",
    next: "Design savedPeople, notes, tags, reminders, and contact-history storage."
  },
  {
    id: "analytics-studio",
    name: "Analytics Studio",
    category: "Phase 4",
    status: "phase",
    stage: "6-9 months",
    accent: "#0891b2",
    description:
      "Premium insight layer that becomes valuable after 60-90 days of stored user history: score improvement, posting consistency, message activity, and weekly reports.",
    folder: "04 - Analytics Studio",
    health: "Delayed intentionally until there is enough history",
    next: "Start consent-based history logging early, but do not build the full dashboard yet."
  },
  {
    id: "lead-export",
    name: "Lead Export",
    category: "Phase 5",
    status: "phase",
    stage: "9-12 months",
    accent: "#b45309",
    description:
      "Manual lead lists, CSV export, dedupe warnings, export logs, team workspace later, and CRM sync only after manual export proves demand.",
    folder: "05 - Lead Export",
    health: "Planned for B2B revenue",
    next: "Keep the first version manual, transparent, and compliance-safe."
  },
  {
    id: "future-skus",
    name: "Future SKUs",
    category: "Year 2",
    status: "planned",
    stage: "Market expansion",
    accent: "#be123c",
    description:
      "Parked standalone product lines: Job Search Command Center for job seekers and Competitor Intelligence Feed for B2B teams.",
    folder: "90 - Future SKUs",
    health: "Parked until the shared AI/context engine is proven",
    next: "Do not build yet. Keep notes, pricing thoughts, and audience-specific positioning here."
  },
  {
    id: "trust-compliance",
    name: "Trust and Compliance",
    category: "Day-one safeguard",
    status: "safeguard",
    stage: "Always on",
    accent: "#15803d",
    description:
      "The non-negotiable trust layer: local-first storage, no private LinkedIn APIs, no background mass-reading, rate limits, clear privacy copy, action log, and export/delete controls.",
    folder: "99 - Trust and Compliance",
    health: "Must ship with Phase 1 basics",
    next: "Implement privacy controls before AI features feel complete."
  }
];

const roadmap = [
  {
    phase: "Phase 1",
    name: "ProfilePilot MVP",
    timing: "0-8 weeks",
    goal: "Viral installs",
    details: "Profile Score, AI headline rewrite, About rewrite, five post ideas, one full post, tone profile."
  },
  {
    phase: "Phase 2",
    name: "Messaging",
    timing: "8-16 weeks",
    goal: "First paid conversions",
    details: "Cold message AI, templates, tone controls, and saved snippets."
  },
  {
    phase: "Phase 3",
    name: "Relationship Memory",
    timing: "4-6 months",
    goal: "Retention",
    details: "Saved people, notes, tags, reminders, last-contact date, and weekly follow-up queue."
  },
  {
    phase: "Phase 4",
    name: "Analytics Studio",
    timing: "6-9 months",
    goal: "Premium upsell",
    details: "Only becomes valuable after 60-90 days of stored history."
  },
  {
    phase: "Phase 5",
    name: "Lead Export",
    timing: "9-12 months",
    goal: "B2B revenue",
    details: "Manual CSV export first; CRM sync later if demand is real."
  },
  {
    phase: "Year 2",
    name: "Future SKUs",
    timing: "Market expansion",
    goal: "Separate funnels",
    details: "Job Search Command Center and Competitor Intelligence Feed as separate products."
  }
];

const productGrid = document.querySelector("#productGrid");
const drawer = document.querySelector("#drawer");
const drawerContent = document.querySelector("#drawerContent");

function statusLabel(status) {
  return {
    foundation: "Foundation",
    "build-now": "Build now",
    phase: "Phase",
    planned: "Planned",
    safeguard: "Safeguard"
  }[status];
}

function renderHeroStats() {
  const stats = [
    ["Modules", products.length],
    ["Build now", products.filter((product) => product.status === "build-now").length],
    ["Phases", products.filter((product) => product.status === "phase").length],
    ["Safeguard", products.filter((product) => product.status === "safeguard").length]
  ];

  document.querySelector("#heroStats").innerHTML = stats
    .map(([label, value]) => `<article><strong>${value}</strong><span>${label}</span></article>`)
    .join("");
}

function renderProducts(filter = "all") {
  const visible = filter === "all" ? products : products.filter((product) => product.status === filter);
  productGrid.innerHTML = visible
    .map(
      (product) => `
      <article class="product-card" style="--accent:${product.accent}">
        <div class="product-visual">
          <span>${product.category}</span>
          <strong>${product.name}</strong>
          <p>${product.stage}</p>
        </div>
        <div class="product-body">
          <div class="card-topline">
            <span class="pill ${product.status}">${statusLabel(product.status)}</span>
            <span>${product.folder}</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-actions">
            <button data-open="${product.id}">Details</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderRoadmap() {
  document.querySelector("#roadmapGrid").innerHTML = roadmap
    .map(
      (item, index) => `
      <article class="roadmap-card">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <p class="eyebrow">${item.phase} / ${item.timing}</p>
        <h3>${item.name}</h3>
        <strong>${item.goal}</strong>
        <p>${item.details}</p>
      </article>
    `
    )
    .join("");
}

function renderStatus() {
  const attention = products.filter((product) => ["build-now", "foundation", "safeguard"].includes(product.status));
  document.querySelector("#statusBoard").innerHTML = attention
    .map(
      (product) => `
      <button class="status-row" data-open="${product.id}">
        <span style="--accent:${product.accent}"></span>
        <strong>${product.name}</strong>
        <p>${product.next}</p>
      </button>
    `
    )
    .join("");
}

function openDrawer(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  drawerContent.innerHTML = `
    <div class="drawer-title" style="--accent:${product.accent}">
      <p class="eyebrow">${product.category}</p>
      <h2 id="drawerTitle">${product.name}</h2>
      <span class="pill ${product.status}">${statusLabel(product.status)}</span>
    </div>
    <p class="drawer-lede">${product.description}</p>
    <div class="detail-grid">
      <article>
        <strong>Folder</strong>
        <span>${product.folder}</span>
      </article>
      <article>
        <strong>Status</strong>
        <span>${product.health}</span>
      </article>
      <article>
        <strong>Next action</strong>
        <span>${product.next}</span>
      </article>
    </div>
  `;
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

document.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open]");
  if (openButton) openDrawer(openButton.dataset.open);
  if (event.target.closest("[data-close]")) closeDrawer();
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});

renderHeroStats();
renderProducts();
renderRoadmap();
renderStatus();
