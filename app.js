const products = [
  {
    id: "centreconnect",
    name: "CentreConnect",
    category: "Civic SaaS",
    status: "needs-attention",
    stage: "Live pilot",
    accent: "#16a34a",
    description:
      "An ECD operating system for parent discovery, applications, centre admin, billing, reporting, and founder operations.",
    liveUrl: "https://centreconnect-app222-8lehbvc2n-mandlas-projects-1424989a.vercel.app",
    repoUrl: "https://github.com/duolabs01-dot/centreconnect-app222",
    vercelProject: "centreconnect-app222",
    health: "Latest deploy failing, previous production deploy ready",
    next: "Fix latest Vercel production deployment and publish a safe case study."
  },
  {
    id: "jobeproperties",
    name: "JobeProperties",
    category: "Property operations",
    status: "live",
    stage: "Production polish",
    accent: "#b45309",
    description:
      "A polished property and accommodation platform for apartments, guesthouse offerings, availability, lead capture, and operations.",
    liveUrl: "https://jobepropco-poakda41g-mandlas-projects-1424989a.vercel.app",
    repoUrl: "https://github.com/duolabs01-dot/JobeProperties",
    vercelProject: "jobepropco",
    health: "Production deployment ready",
    next: "Pick canonical Vercel project and align the GitHub default branch."
  },
  {
    id: "cortex",
    name: "CORTEX",
    category: "AI memory",
    status: "active",
    stage: "Prototype platform",
    accent: "#6366f1",
    description:
      "A personal intelligence system spanning vaults, search, recall, AI provider routing, extension ideas, and web surfaces.",
    liveUrl: "https://cortex-ny2xuum9w-mandlas-projects-1424989a.vercel.app",
    repoUrl: "https://github.com/duolabs01-dot/CORTEX",
    vercelProject: "cortex",
    health: "Production deployment ready",
    next: "Choose one killer public demo flow and reconcile public/private visibility."
  },
  {
    id: "where2",
    name: "Where2",
    category: "Local discovery",
    status: "live",
    stage: "Working deployed app",
    accent: "#0ea5e9",
    description:
      "A mobile-first nearby venue discovery product with maps, filters, Supabase-backed places, and distance logic.",
    liveUrl: "https://where2-o1itjb9iw-mandlas-projects-1424989a.vercel.app",
    repoUrl: "https://github.com/duolabs01-dot/where2_",
    vercelProject: "where2",
    health: "Production deployment ready",
    next: "Capture mobile screenshots and document venue data assumptions."
  },
  {
    id: "callcue",
    name: "CallCue",
    category: "Sales tooling",
    status: "active",
    stage: "Extension beta polish",
    accent: "#ea580c",
    description:
      "A browser-side sales assistant for call timing, contact context, field extraction, and sharper pre-call awareness.",
    liveUrl: "https://callcue-privacy-rgj7fv3re-mandlas-projects-1424989a.vercel.app",
    repoUrl: "https://github.com/duolabs01-dot/callcue-privacy",
    vercelProject: "callcue-privacy",
    health: "Landing/privacy deployment ready",
    next: "Connect or create the main extension repo and prepare Chrome Store checklist."
  },
  {
    id: "profilepilot",
    name: "ProfilePilot",
    category: "LinkedIn extension",
    status: "planned",
    stage: "Phase 1 MVP",
    accent: "#111827",
    description:
      "A LinkedIn AI copilot that starts with a profile score, AI headline/about rewrites, post ideas, and a local-first tone profile.",
    liveUrl: "",
    repoUrl: "",
    vercelProject: "Not deployed yet",
    health: "Build brief ready, implementation in progress",
    next: "Build the Chrome MV3 extension around the first-score moment."
  }
];

const roadmap = [
  {
    phase: "Phase 1",
    name: "ProfilePilot MVP",
    timing: "0-8 weeks",
    goal: "Viral installs",
    details: "Profile Score, headline rewrite, About rewrite, five post ideas, one generated post, tone profile."
  },
  {
    phase: "Phase 2",
    name: "Messaging",
    timing: "8-16 weeks",
    goal: "First paid conversions",
    details: "Cold message generator, goal-based templates, tone controls, and saved snippets."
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
    details: "Profile score history, post consistency, strongest themes, message activity, and weekly reports."
  },
  {
    phase: "Phase 5",
    name: "Lead Export",
    timing: "9-12 months",
    goal: "B2B revenue",
    details: "Saved lead lists, manual CSV export, dedupe warnings, export log, and later CRM sync."
  },
  {
    phase: "Year 2",
    name: "Future SKUs",
    timing: "Market expansion",
    goal: "Separate funnels",
    details: "Competitor Intelligence Feed and Job Search Command Center as separate product lines."
  }
];

const productGrid = document.querySelector("#productGrid");
const drawer = document.querySelector("#drawer");
const drawerContent = document.querySelector("#drawerContent");

function statusLabel(status) {
  return {
    live: "Live",
    active: "Active",
    planned: "Planned",
    "needs-attention": "Needs attention"
  }[status];
}

function renderHeroStats() {
  const stats = [
    ["Products", products.length],
    ["Live", products.filter((product) => product.status === "live").length],
    ["Active", products.filter((product) => product.status === "active").length],
    ["Planned", products.filter((product) => product.status === "planned").length]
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
            <span>${product.vercelProject}</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-actions">
            <button data-open="${product.id}">Details</button>
            ${product.liveUrl ? `<a href="${product.liveUrl}" target="_blank" rel="noreferrer">Live</a>` : ""}
            ${product.repoUrl ? `<a href="${product.repoUrl}" target="_blank" rel="noreferrer">GitHub</a>` : ""}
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
  const attention = products.filter((product) => product.status === "needs-attention" || product.status === "planned");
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
        <strong>Stage</strong>
        <span>${product.stage}</span>
      </article>
      <article>
        <strong>Deployment</strong>
        <span>${product.health}</span>
      </article>
      <article>
        <strong>Next action</strong>
        <span>${product.next}</span>
      </article>
    </div>
    <div class="drawer-actions">
      ${product.liveUrl ? `<a href="${product.liveUrl}" target="_blank" rel="noreferrer">Open live product</a>` : ""}
      ${product.repoUrl ? `<a href="${product.repoUrl}" target="_blank" rel="noreferrer">Open GitHub repo</a>` : ""}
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
