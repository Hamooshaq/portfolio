import { projectTranslations } from "./project-translations";
export type Category = "full-stack" | "ai" | "business";
export interface PortfolioProject {
  translations?: { id?: ProjectTranslation };
  projectType?: "business" | "demonstration" | "personal" | "academic";
  description?: string;
  period?: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  gallery?: { url: string; alt: string }[];
  slug: string;
  title: string;
  label: string;
  category: Category[];
  summary: string;
  role: string;
  status: string;
  stack: string[];
  problem: string;
  solution: string;
  features: string[];
  architecture: string[];
  decisions: string[];
  evidence: string;
  image?: string;
  imageAlt?: string;
  source?: string;
  demo?: string;
}
export type ProjectTranslation = Partial<
  Pick<
    PortfolioProject,
    | "title"
    | "label"
    | "summary"
    | "role"
    | "status"
    | "description"
    | "problem"
    | "solution"
    | "features"
    | "architecture"
    | "decisions"
    | "evidence"
    | "imageAlt"
    | "seoTitle"
    | "seoDescription"
  >
> & { galleryAlt?: string[] };
const initialProjects: PortfolioProject[] = [
  {
    role: "Co-founder \u00b7 web and technical development",
    projectType: "business",
    featured: true,
    category: ["full-stack", "business"],
    gallery: [
      {
        url: "/portfolio-artifacts/commercial/wessky-mobile.webp",
        alt: "WESSKY actual mobile interface",
      },
    ],
    slug: "wessky",
    title: "WESSKY",
    label: "Real business / streetwear & editorial CMS",
    summary:
      "A live streetwear brand platform combining campaign storytelling, collection galleries and a private editorial CMS.",
    status: "Live business website \u00b7 Netlify deployment",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Prisma",
      "Neon PostgreSQL",
      "Neon Object Storage",
      "NextAuth",
      "Netlify",
    ],
    problem:
      "A real brand needs consistent campaign imagery and reliable publishing without making the public site depend on manual source changes.",
    solution:
      "An editorial archive and authenticated CMS manage collection stories, galleries, media and incoming feedback. Public content and administrative writes have separate access paths.",
    features: [
      "Collection and campaign storytelling with original WESSKY photography",
      "Draft and published editorial content",
      "Authenticated administration and gallery ordering",
      "Validated media uploads to Neon object storage",
      "Contact and feedback handling",
    ],
    architecture: [
      "Next.js public routes \u2192 published content queries",
      "NextAuth session \u2192 current admin record and role checks \u2192 CMS mutations",
      "Prisma \u2192 dedicated PostgreSQL data; S3-compatible client \u2192 Neon media bucket",
      "Netlify \u2192 deployed application with environment-specific configuration",
    ],
    decisions: [
      "Recheck admin identity, role and account version on the server rather than trusting a hidden button.",
      "Validate media targets against the configured Neon bucket and verify public reads before saving a URL.",
      "Keep preview environments read-only and avoid representing archived editorial content as current stock.",
    ],
    evidence:
      "A real brand website with a private editorial workflow. The public archive presents collections and campaigns; it does not claim live inventory or a shopping checkout.",
    demo: "https://wessky-co-archive.netlify.app",
    source: "https://github.com/Hamooshaq/wessky-co-archive",
    image: "/portfolio-artifacts/commercial/wessky-desktop.webp",
    imageAlt: "Actual WESSKY live website with original campaign photography",
  },
  {
    role: "Design and full-stack development \u00b7 independent portfolio demonstration",
    projectType: "demonstration",
    featured: true,
    category: ["full-stack", "business"],
    gallery: [
      {
        url: "/portfolio-artifacts/commercial/workbase-mobile.webp",
        alt: "WORKBASE actual mobile interface",
      },
    ],
    slug: "workbase",
    title: "WORKBASE",
    label: "Business applications / agency operations",
    summary:
      "An agency workspace connecting clients, projects, milestones, tasks and invoices with server-enforced access rules.",
    status:
      "Interactive demonstration \u00b7 synthetic data and simulated payments",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Neon", "PGlite"],
    problem:
      "Small teams need a consistent view of client work, deadlines, responsibilities and outstanding invoices.",
    solution:
      "A shared operations interface connects relational client and project records to tasks, team workload and financial reporting inside isolated demo workspaces.",
    features: [
      "Client and project management with budgets and deadlines",
      "Milestones, task assignments and Kanban status updates",
      "Invoice line items, calculated totals and printable invoices",
      "Owner, project lead and team member perspectives",
      "Reports and CSV export",
    ],
    architecture: [
      "Browser \u2192 same-origin API \u2192 hashed session identity",
      "Role checks \u2192 workspace-scoped service operations",
      "PostgreSQL relationships \u2192 workspace-aware foreign keys",
      "Server calculations \u2192 integer currency amounts and invoice state transitions",
    ],
    decisions: [
      "Derive workspace identity from the session and scope related records consistently.",
      "Recalculate invoice totals on the server and restrict changes after an invoice leaves draft.",
      "Offer role switching only within synthetic private demo workspaces; no real payments or production accounts.",
    ],
    evidence:
      "Try the agency workflow with synthetic demo data. Role switching belongs to the isolated demonstration; invoices do not collect real payments.",
    demo: "https://workbase-agency.vercel.app",
    source: "https://github.com/Hamooshaq/workbase-agency",
    image: "/portfolio-artifacts/commercial/workbase-desktop.webp",
    imageAlt: "Actual WORKBASE agency management interface",
  },
  {
    role: "Design and full-stack development \u00b7 independent portfolio demonstration",
    projectType: "demonstration",
    featured: true,
    category: ["full-stack", "business"],
    gallery: [
      {
        url: "/portfolio-artifacts/commercial/reserva-mobile.webp",
        alt: "RESERVA actual mobile interface",
      },
    ],
    slug: "reserva",
    title: "RESERVA",
    label: "Full-stack development / booking operations",
    summary:
      "A booking platform connecting service selection, staff availability and appointment management in private demonstration workspaces.",
    status:
      "Interactive demonstration \u00b7 fictional studio and synthetic appointments",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Neon", "PGlite"],
    problem:
      "A service business needs bookings that respect business hours, staff availability, appointment duration and concurrent reservations.",
    solution:
      "A customer booking wizard and staff calendar share a transactional scheduling backend. Customers, front-desk staff and administrators have distinct workflows.",
    features: [
      "Service and stylist selection with available time slots",
      "Appointment history, cancellation and rescheduling",
      "Day and week calendars with duration blocks",
      "Operating hours and staff availability management",
      "Isolated demo workspaces with role enforcement",
    ],
    architecture: [
      "Customer or staff interface \u2192 authenticated API",
      "Business timezone conversion \u2192 available-slot calculation",
      "PostgreSQL appointments and booking slots \u2192 transactional reservation",
      "Session workspace \u2192 scoped services, staff and customer records",
    ],
    decisions: [
      "Availability is the intersection of studio hours, stylist schedules, service duration and existing reservations.",
      "Reject conflicting bookings atomically rather than relying on availability displayed earlier in the browser.",
      "Use a separate synthetic workspace per visitor; a demo booking is not a real reservation.",
    ],
    evidence:
      "Bookings are saved inside a visitor-specific demonstration workspace. The demo illustrates availability and scheduling; it does not book a real appointment.",
    demo: "https://reserva-booking-omega.vercel.app",
    source: "https://github.com/Hamooshaq/reserva-booking",
    image: "/portfolio-artifacts/commercial/reserva-desktop.webp",
    imageAlt:
      "Actual RESERVA role selection and booking demonstration interface",
  },
  {
    role: "Design and full-stack development \u00b7 independent portfolio demonstration",
    projectType: "demonstration",
    featured: true,
    category: ["full-stack", "business"],
    gallery: [
      {
        url: "/portfolio-artifacts/commercial/forma-mobile.webp",
        alt: "FORMA actual mobile interface",
      },
    ],
    slug: "forma",
    title: "FORMA",
    label: "Frontend development / architecture studio website",
    summary:
      "An editorial architecture studio website with considered typography, responsive project galleries and a validated inquiry workflow.",
    status: "Independent demonstration \u00b7 fictional architecture studio",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Structured content"],
    problem:
      "A design studio needs to communicate its work and approach clearly across devices while giving prospective clients an obvious next step.",
    solution:
      "A structured, image-led website brings together project detail pages, services, studio information, journal entries and an inquiry form.",
    features: [
      "Responsive editorial layouts and mobile navigation",
      "Project filtering and individual project galleries",
      "Studio, services and journal pages",
      "Validated inquiry workflow",
      "SEO metadata and optimized local photography",
    ],
    architecture: [
      "Typed structured content \u2192 Next.js pages",
      "Reusable navigation and editorial components \u2192 responsive layouts",
      "Local licensed imagery \u2192 optimized image delivery",
      "Inquiry form \u2192 validated demonstration workflow",
    ],
    decisions: [
      "Keep static editorial content independent of a database to minimize operational dependencies.",
      "Use licensed representative photography and identify the studio and projects as fictional.",
      "Do not imply that demonstration inquiries are delivered as real email.",
    ],
    evidence:
      "An independent architecture-studio demonstration. The inquiry form prepares a downloadable brief; it does not send an email.",
    demo: "https://forma-studio-demo-theta.vercel.app",
    source: "https://github.com/Hamooshaq/forma-studio",
    image: "/portfolio-artifacts/commercial/forma-desktop.webp",
    imageAlt:
      "Actual FORMA architecture studio homepage with editorial typography and courtyard photography",
  },
  {
    slug: "archlink",
    projectType: "demonstration",
    title: "Archlink",
    label: "Marketplace & project workspace",
    category: ["full-stack", "business"],
    summary:
      "A two-sided workspace connecting architectural project briefs, proposals, milestones, and collaboration.",
    role: "Application development · demonstration project",
    status: "Demo project · simulated payment workflows",
    stack: ["React", "TypeScript", "Vinext", "Drizzle", "Cloudflare D1 / R2"],
    problem:
      "Project briefs, proposals, files, and progress updates need a shared place where both customers and architects can follow the work.",
    solution:
      "A role-based application with a public marketplace and separate customer and architect workspaces. A self-contained demo lets visitors explore the workflows without creating an account.",
    features: [
      "Project discovery, search, filtering, and proposal flows",
      "Customer and architect views with milestones and revisions",
      "Document, messaging, and activity interfaces",
      "Server-side workspace and upload routes with ownership checks",
    ],
    architecture: [
      "React workspace → application routes",
      "Server identity → authorized workspace operations",
      "Drizzle → D1 structured records; R2 → uploaded documents",
    ],
    decisions: [
      "Separate the interactive demo from authenticated persistence so sample records never imply real customer activity.",
      "Treat finance views as workflow demonstrations: they do not prove a payment processor or escrow integration.",
    ],
    evidence:
      "The embedded demo runs with sample data in memory, without a login or real payment processing. Reloading resets changes. Database schema and server routes exist in the standalone application; the portfolio demo does not connect to them.",
    demo: "/demos/archlink",
    image: "/portfolio-artifacts/overhaul/archlink.webp",
    imageAlt:
      "Archlink demonstration workspace with project navigation and sample project cards",
  },
  {
    slug: "smart-study",
    projectType: "academic",
    title: "Smart Study Assistant",
    label: "Full-stack application / AI integration",
    category: ["full-stack", "ai"],
    summary:
      "From document upload to cited answers, flashcards, quizzes, and learning progress in one application.",
    role: "Full-stack application and RAG development",
    status: "Local application + separate public AI demo",
    stack: ["Python", "FastAPI", "SQLite", "FAISS", "BGE-M3", "Ollama"],
    problem:
      "Students need to find and revisit information inside their own PDF and PowerPoint materials without losing the original source context.",
    solution:
      "A document-driven learning application combines user accounts, document processing, retrieval, generated study materials, and progress tracking.",
    features: [
      "Registration, sessions, and user-separated documents",
      "PDF / PowerPoint ingestion and page or slide references",
      "Document-grounded questions, summaries, and flashcards",
      "Quiz generation, scoring, and persisted learning history",
    ],
    architecture: [
      "HTML / CSS / JavaScript interface → FastAPI routes",
      "Session validation → per-user SQLite records and document storage",
      "Document parser → chunks → BGE-M3 → FAISS retrieval",
      "Retrieved context → local Ollama generation → cited response",
    ],
    decisions: [
      "Keep the local application and public Gradio demonstration separate from thesis experiments.",
      "Expose source references so a learner can check generated answers.",
      "The hosted demo has different model/runtime constraints and does not demonstrate the entire local authentication system.",
    ],
    evidence:
      "Application routes, README, and tests inspected. The Hugging Face demo may sleep; the case study remains accessible independently.",
    source: "https://github.com/Hamooshaq/smart-study-assistant-rag",
    demo: "/demos/study",
    image: "/portfolio-artifacts/overhaul/study.webp",
    imageAlt: "Smart Study Assistant document and question interface",
  },
  {
    slug: "kopi-rute",
    projectType: "business",
    title: "Kopi Rute",
    label: "Historical business / operations software",
    category: ["business", "full-stack"],
    summary:
      "Coffee-business software spanning a cashier application, product stock, transaction reporting, and a web presence.",
    role: "Founder · technical and operational development",
    status: "Historical business · new interactive POS demo",
    stack: ["Python", "Tkinter", "MySQL", "Pandas", "Matplotlib", "JavaScript"],
    problem:
      "A small coffee business needs consistent records of products, stock, transactions, payment status, and daily sales.",
    solution:
      "A desktop cashier application brings product management, transaction entry, receipts, reporting, and stock changes into one workflow, alongside separate website experiments.",
    features: [
      "Product pricing and stock management",
      "Transaction recording and payment / service status",
      "Receipt generation and Excel export",
      "Daily reporting and sales visualizations",
    ],
    architecture: [
      "Tkinter cashier interface → Python operations",
      "Parameterized SQL → MySQL product and transaction tables",
      "Transaction records → Pandas reporting → chart / Excel outputs",
    ],
    decisions: [
      "Present the cashier as a desktop application; do not claim it is a deployed SaaS product.",
      "Keep historical customer transactions and business reports outside the public portfolio.",
      "Legacy payment and website experiments are not presented as a production checkout.",
    ],
    evidence:
      "Cashier source inspected outside the portfolio repository. The business is historical. The new browser POS demonstrates orders, stock, receipts and reports with sample data stored locally. It is not a live shop or the original desktop system.",
    demo: "/demos/kopi-rute",
    image: "/portfolio-artifacts/overhaul/kopi-pos.webp",
    imageAlt:
      "New Kopi Rute browser POS demonstration with sample menu and checkout",
  },
  {
    slug: "inventory-planner",
    projectType: "academic",
    title: "Demand & Inventory Planner",
    label: "Business intelligence / decision support",
    category: ["business", "ai"],
    summary:
      "Turn demand forecasts into inspectable ingredient needs, stock coverage, and reorder decisions.",
    role: "Forecasting pipeline and application development",
    status: "Capstone prototype · interactive planning demonstration",
    stack: ["Python", "Pandas", "Machine Learning", "Streamlit", "React"],
    problem:
      "Demand forecasts alone do not tell an operator which ingredients may run short or how much to reorder.",
    solution:
      "A planning interface connects demand forecasts to ingredient usage and explicit inventory calculations, with scenario controls and an inspectable decision path.",
    features: [
      "Sales and ingredient views",
      "Planning horizon and scenario controls",
      "Stock coverage and reorder calculations",
      "CSV inventory input and downloadable outputs",
    ],
    architecture: [
      "Historical input → preprocessing → forecasting pipeline",
      "Demand forecast + ingredient mapping → inventory calculations",
      "Streamlit app / browser planning demo → visual decision support",
    ],
    decisions: [
      "Keep model predictions separate from deterministic stock and reorder calculations.",
      "The browser demo uses bundled example outputs, not a live model or current store inventory.",
      "No purchasing or stock mutations are performed by the portfolio demo.",
    ],
    evidence:
      "Source and existing bundled planning interface inspected. Demonstration data must not be used as current inventory.",
    source: "https://github.com/Hamooshaq/time-series-forecasting",
    demo: "/demos/inventory",
    image: "/portfolio-artifacts/forecasting/streamlit-dashboard.png",
    imageAlt:
      "Restaurant forecasting Streamlit dashboard with demand and inventory views",
  },
  {
    slug: "crowd",
    projectType: "personal",
    title: "Crowd Density Estimation",
    label: "Computer vision / spatial analytics",
    category: ["ai"],
    summary:
      "Upload an image and inspect a real crowd-density estimate, heatmap and spatial overlay.",
    role: "Model experimentation and inference application development",
    status: "Research prototype · live CPU inference",
    stack: ["Python", "PyTorch", "CSRNet", "Gradio", "React"],
    problem:
      "Dense crowds are difficult to count visually; a density map helps explain where an estimate comes from.",
    solution:
      "A trained density-estimation pipeline with an upload interface, heatmap overlays and separately labeled saved samples.",
    features: [
      "Image upload and real CPU inference",
      "Density heatmap and overlay",
      "Adjustable opacity",
      "Optional baseline comparison",
    ],
    architecture: [
      "Browser file → Gradio API",
      "Preprocessing → trained PyTorch checkpoint",
      "Density map → count and visual outputs",
    ],
    decisions: [
      "Expose spatial output alongside the count.",
      "Separate live predictions from saved research samples.",
      "No face identification; research estimates are not safety guarantees.",
    ],
    evidence:
      "The public endpoint returned a numerical estimate and three visual outputs for an existing sample image. This functional test is not an accuracy benchmark.",
    demo: "/demos/crowd",
    source: "https://github.com/Hamooshaq/crowd-counting",
    image: "/portfolio-artifacts/crowd-detection/IMG_121.jpg",
    imageAlt: "Existing crowd-counting sample image",
  },
  {
    slug: "deepfake",
    projectType: "personal",
    title: "Video Authenticity Research",
    label: "Computer vision / model serving",
    category: ["ai"],
    summary:
      "Inspect video classification with configurable frame sampling, face cropping and frame-level model probabilities.",
    role: "Computer vision experimentation and inference integration",
    status: "Research demo · not a verification service",
    stack: ["Python", "PyTorch", "ResNet50", "OpenCV", "Gradio"],
    problem:
      "A video classifier needs an inspectable workflow to explain sampling and prediction behavior.",
    solution:
      "A video-upload application exposing a trained model, frame selection, optional face crop and per-frame probabilities.",
    features: [
      "Video upload and sampling",
      "Optional face crop",
      "Adjustable threshold",
      "Frame probability inspection",
    ],
    architecture: [
      "Video → OpenCV frame extraction",
      "Optional crop → normalized tensors",
      "ResNet50 → frame scores → aggregate prediction",
    ],
    decisions: [
      "Use free CPU hosting with bounded media inputs.",
      "Scores are research outputs, never proof of authenticity or deception.",
      "Keep evaluation artifacts separate from pipeline smoke tests.",
    ],
    evidence:
      "A generated test-pattern video passed through the public endpoint and returned four frame scores. This checks functionality, not accuracy on real deepfakes.",
    demo: "/demos/deepfake",
    source: "https://github.com/Hamooshaq/deepfake-video-detection",
    image: "/portfolio-artifacts/deepfake/roc-video.png",
    imageAlt: "Existing model evaluation plot",
  },
];
const internalScreenshots: Record<
  string,
  { image: string; gallery: { url: string; alt: string }[] }
> = {
  workbase: {
    image: "/portfolio-artifacts/commercial/workbase-overview.webp",
    gallery: [
      {
        url: "/portfolio-artifacts/commercial/workbase-projects.webp",
        alt: "WORKBASE projects with synthetic agency clients",
      },
      {
        url: "/portfolio-artifacts/commercial/workbase-tasks.webp",
        alt: "WORKBASE task board showing assignment and delivery status",
      },
      {
        url: "/portfolio-artifacts/commercial/workbase-invoices.webp",
        alt: "WORKBASE invoices with simulated payment data",
      },
    ],
  },
  reserva: {
    image: "/portfolio-artifacts/commercial/reserva-overview.webp",
    gallery: [
      {
        url: "/portfolio-artifacts/commercial/reserva-calendar.webp",
        alt: "RESERVA booking calendar in a private synthetic workspace",
      },
      {
        url: "/portfolio-artifacts/commercial/reserva-calendar-mobile.webp",
        alt: "RESERVA calendar on mobile",
      },
    ],
  },
};
export const portfolioProjects: PortfolioProject[] = initialProjects
  .filter((p) => p.slug !== "kopi-rute")
  .map((p) => ({
    ...p,
    ...internalScreenshots[p.slug],
    translations: { id: projectTranslations[p.slug] },
  }));
export const services = [
  {
    title: "Websites & frontends",
    description:
      "Responsive company websites, product interfaces, landing pages, and accessible React applications.",
    tags: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    title: "Business applications",
    description:
      "Dashboards, internal tools, database-backed workflows, reporting, and API integration.",
    tags: "Python · FastAPI · SQL · REST APIs",
  },
  {
    title: "AI integration",
    description:
      "Document search, RAG assistants, model-backed features, and practical automation inside usable software.",
    tags: "RAG · FAISS · PyTorch · model integration",
  },
  {
    title: "Agency & team support",
    description:
      "Scoped implementation work, frontend delivery, backend features, and documented handoff for freelance and subcontract engagements.",
    tags: "Freelance · remote contracts · white-label delivery",
  },
];
