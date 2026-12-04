"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ARCHITECTS, MESSAGES, PROJECTS, THREADS, TRANSACTIONS } from "./data";
import {
  ArchitectDirectory,
  ArchitectDiscover,
  CustomerHome,
  EmptySearch,
  ProjectCard,
  ArchitectCard,
} from "./DashboardViews";
import {
  ChatCenter,
  CustomerPayments,
  FinanceDashboard,
  TransactionHistory,
} from "./FinanceAndChat";
import { ModalLayer } from "./ModalLayer";
import { ArchitectWorkspace, CustomerProjects } from "./ProjectViews";
import { Shell } from "./Shell";
import type {
  Message,
  ModalType,
  Project,
  Role,
  WorkspaceView,
} from "./types";

type ArchlinkAppProps = {
  initialRole?: Role;
  displayName?: string;
  authenticated?: boolean;
};

export function ArchlinkApp({
  initialRole = "customer",
  displayName = "Budi Raharjo",
  authenticated = false,
}: ArchlinkAppProps) {
  const [role, setRole] = useState<Role>(initialRole);
  const [view, setView] = useState<WorkspaceView>(
    initialRole === "customer" ? "home" : "discover",
  );
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [messages, setMessages] = useState<Message[]>(MESSAGES);
  const [selectedProject, setSelectedProject] = useState<Project>(
    PROJECTS.find((project) => project.status === "in_progress") ?? PROJECTS[0],
  );
  const [modal, setModal] = useState<ModalType>(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(authenticated);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    async function loadWorkspace() {
      try {
        const response = await fetch(`/api/workspace?role=${role}`, {
          cache: "no-store",
        });
        if (!response.ok) return;
        const payload = (await response.json()) as {
          projects?: Array<Record<string, unknown>>;
        };
        if (cancelled || !payload.projects?.length) return;
        const mapped = payload.projects.map(mapProjectFromApi);
        setProjects(mapped);
        setSelectedProject(
          mapped.find((project) => project.status === "in_progress") ?? mapped[0],
        );
      } catch {
        showToast("Workspace lokal aktif. Sinkronisasi akan dicoba kembali.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadWorkspace();
    return () => {
      cancelled = true;
    };
  }, [authenticated, role, showToast]);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query)),
    );
  }, [projects, search]);

  const filteredArchitects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return ARCHITECTS;
    return ARCHITECTS.filter(
      (architect) =>
        architect.name.toLowerCase().includes(query) ||
        architect.location.toLowerCase().includes(query) ||
        architect.specialties.some((specialty) =>
          specialty.toLowerCase().includes(query),
        ),
    );
  }, [search]);

  function changeRole(nextRole: Role) {
    setRole(nextRole);
    setView(nextRole === "customer" ? "home" : "discover");
    setSearch("");
    showToast(
      nextRole === "customer"
        ? "Mode Customer aktif"
        : "Mode Architect aktif",
    );
  }

  function openProject(project: Project) {
    setSelectedProject(project);
    setModal("project-detail");
  }

  function openApply(project: Project) {
    setSelectedProject(project);
    setModal("apply");
  }

  async function submitProposal(
    project: Project,
    amount: number,
    duration: number,
  ) {
    if (authenticated) {
      const response = await fetch("/api/workspace", {
        body: JSON.stringify({
          action: "apply",
          projectId: project.id,
          amount,
          durationDays: duration,
          message:
            "Proposal lengkap dikirim melalui workspace Archlink. Saya siap membahas scope dan timeline lebih lanjut.",
        }),
        headers: { "content-type": "application/json" },
        method: "POST",
      });
      if (!response.ok) {
        showToast("Proposal belum terkirim. Coba kembali.");
        return;
      }
    }
    setProjects((current) =>
      current.map((item) =>
        item.id === project.id
          ? { ...item, proposals: item.proposals + 1 }
          : item,
      ),
    );
    setModal(null);
    showToast("Proposal berhasil dikirim ke client");
  }

  async function sendMessage(threadId: string, body: string) {
    const nextMessage: Message = {
      id: crypto.randomUUID(),
      threadId,
      sender: "me",
      body,
      time: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((current) => [...current, nextMessage]);
    if (authenticated) {
      try {
        await fetch("/api/workspace", {
          body: JSON.stringify({ action: "send-message", threadId, body }),
          headers: { "content-type": "application/json" },
          method: "POST",
        });
      } catch {
        showToast("Pesan tersimpan lokal dan akan disinkronkan.");
      }
    }
  }

  function createProject(project: Project) {
    setProjects((current) => [project, ...current]);
    setSelectedProject(project);
    setView("customer-projects");
    showToast("Project berhasil dipublikasikan");
  }

  const unread = THREADS.reduce((total, thread) => total + thread.unread, 0);
  const noSearchResults =
    search.trim() && !filteredProjects.length && !filteredArchitects.length;

  return (
    <>
      {!authenticated && <aside className="portfolio-demo-notice">Demonstrasi perangkat lunak — seluruh profil, proyek, rating, dan nilai pembayaran adalah data contoh. Tidak ada transaksi uang nyata.</aside>}
      <Shell
        displayName={displayName}
        onCreateProject={() => setModal("create-project")}
        onNotifications={() => setModal("notifications")}
        onRoleChange={changeRole}
        onSearch={setSearch}
        onViewChange={setView}
        role={role}
        search={search}
        unread={unread}
        view={view}
      >
        {loading ? (
          <LoadingWorkspace />
        ) : noSearchResults ? (
          <EmptySearch query={search} />
        ) : search.trim() ? (
          <SearchResults
            architects={filteredArchitects}
            onApply={openApply}
            onOpen={openProject}
            projects={filteredProjects}
            role={role}
            search={search}
          />
        ) : (
          <>
            {view === "home" && (
              <CustomerHome
                architects={filteredArchitects}
                onCreateProject={() => setModal("create-project")}
                onOpenArchitects={() => setView("architects")}
                onOpenProject={openProject}
                projects={filteredProjects}
              />
            )}
            {view === "architects" && (
              <ArchitectDirectory architects={filteredArchitects} />
            )}
            {view === "customer-projects" && (
              <CustomerProjects
                onCreate={() => setModal("create-project")}
                onMessage={() => setView("messages")}
                onOpen={(project) => {
                  setSelectedProject(project);
                  if (project.status === "open") {
                    setModal("project-detail");
                  } else {
                    setRole("architect");
                    setView("architect-projects");
                  }
                }}
                projects={projects}
              />
            )}
            {view === "payments" && (
              <CustomerPayments
                onPay={() => setModal("payment")}
                projects={projects}
              />
            )}
            {view === "history" && (
              <TransactionHistory transactions={TRANSACTIONS} />
            )}
            {view === "discover" && (
              <ArchitectDiscover
                onApply={openApply}
                onFinance={() => setView("finance")}
                onOpen={openProject}
                projects={filteredProjects}
              />
            )}
            {view === "architect-projects" && (
              <ArchitectWorkspace
                onMessage={() => setView("messages")}
                onPayment={() => setModal("payment")}
                onProjectChange={setSelectedProject}
                onUpload={() => setModal("upload")}
                projects={projects}
                selectedProject={selectedProject}
              />
            )}
            {view === "finance" && (
              <FinanceDashboard
                onWithdraw={() => setModal("withdraw")}
                transactions={TRANSACTIONS}
              />
            )}
            {view === "messages" && (
              <ChatCenter
                messages={messages}
                onSend={sendMessage}
                onUpload={() => setModal("upload")}
                threads={THREADS}
              />
            )}
          </>
        )}
      </Shell>

      <ModalLayer
        authenticated={authenticated}
        modal={modal}
        onClose={() => setModal(null)}
        onCreateProject={createProject}
        onOpenApply={() => setModal("apply")}
        onOpenPayment={() => setModal("payment")}
        onSubmitProposal={submitProposal}
        project={selectedProject}
        role={role}
      />

      {toast && (
        <div aria-live="polite" className="toast">
          <span>✓</span>
          {toast}
        </div>
      )}
      {!authenticated && (
        <div className="demo-badge">
          <span>Demo interaktif</span>
          <Link href="/work/archlink">
            Kembali ke studi kasus
          </Link>
        </div>
      )}
    </>
  );
}

function SearchResults({
  search,
  projects,
  architects,
  role,
  onOpen,
  onApply,
}: {
  search: string;
  projects: Project[];
  architects: typeof ARCHITECTS;
  role: Role;
  onOpen: (project: Project) => void;
  onApply: (project: Project) => void;
}) {
  return (
    <div className="page-container search-results-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow blue">Hasil pencarian</span>
          <h1>Hasil untuk “{search}”</h1>
          <p>
            {projects.length} project dan {architects.length} arsitek ditemukan.
          </p>
        </div>
      </div>
      {projects.length > 0 && (
        <section className="search-section">
          <h2>Project</h2>
          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                onApply={role === "architect" ? onApply : undefined}
                onOpen={onOpen}
                project={project}
                role={role}
              />
            ))}
          </div>
        </section>
      )}
      {architects.length > 0 && (
        <section className="search-section">
          <h2>Arsitek</h2>
          <div className="architect-grid">
            {architects.map((architect) => (
              <ArchitectCard architect={architect} key={architect.id} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function LoadingWorkspace() {
  return (
    <div className="page-container loading-workspace">
      <div className="loading-line wide" />
      <div className="loading-line medium" />
      <div className="loading-card-grid">
        <div />
        <div />
        <div />
      </div>
      <div className="loading-panel" />
    </div>
  );
}

function mapProjectFromApi(raw: Record<string, unknown>): Project {
  const status = isProjectStatus(raw.status) ? raw.status : "open";
  const title =
    typeof raw.title === "string" ? raw.title : "Project arsitektur Archlink";
  return {
    id: String(raw.id ?? crypto.randomUUID()),
    title,
    category: String(raw.category ?? "Arsitektur"),
    location: String(raw.location ?? "Indonesia"),
    description: String(raw.description ?? ""),
    budgetMin: Number(raw.budget_min ?? raw.budgetMin ?? 50_000_000),
    budgetMax: Number(raw.budget_max ?? raw.budgetMax ?? 100_000_000),
    deadline: new Date(
      String(raw.deadline ?? "2026-12-31"),
    ).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    status,
    progress: Number(raw.progress ?? 0),
    image: String(raw.image ?? "/archlink/figma/home-image-1.png"),
    customerName: "Budi Raharjo",
    customerInitials: "BR",
    architectName: raw.architect_email ? displayNameFromEmail(String(raw.architect_email)) : undefined,
    postedAt: "baru saja",
    proposals: 8,
    tags: [String(raw.category ?? "Arsitektur"), "Terbarukan", "Indonesia"],
    verified: true,
  };
}

function isProjectStatus(value: unknown): value is Project["status"] {
  return (
    value === "open" ||
    value === "in_progress" ||
    value === "review" ||
    value === "completed" ||
    value === "cancelled"
  );
}

function displayNameFromEmail(value: string) {
  return value
    .split("@")[0]
    .split(/[._-]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
