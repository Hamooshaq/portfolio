"use client";
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { formatCurrency } from "./data";
import { FigmaIcon } from "./FigmaIcon";
import type { Project, ProjectTab } from "./types";

type CustomerProjectsProps = {
  projects: Project[];
  onOpen: (project: Project) => void;
  onMessage: () => void;
  onCreate: () => void;
};

export function CustomerProjects({
  projects,
  onOpen,
  onMessage,
  onCreate,
}: CustomerProjectsProps) {
  const [filter, setFilter] = useState<
    "all" | "open" | "in_progress" | "completed"
  >("all");
  const filtered =
    filter === "all"
      ? projects
      : projects.filter((project) => project.status === filter);

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <span className="eyebrow blue">Project Saya</span>
          <h1>Kelola semua project arsitektur Anda</h1>
          <p>Pantau proposal, progres pekerjaan, pembayaran, dan dokumen.</p>
        </div>
        <button className="primary-button" onClick={onCreate} type="button">
          + Buat Project Baru
        </button>
      </div>

      <div className="project-summary-row">
        <SummaryMetric label="Total Project" value={String(projects.length)} tone="blue" />
        <SummaryMetric
          label="Mencari Arsitek"
          value={String(projects.filter((project) => project.status === "open").length)}
          tone="amber"
        />
        <SummaryMetric
          label="Sedang Berjalan"
          value={String(
            projects.filter((project) => project.status === "in_progress").length,
          )}
          tone="purple"
        />
        <SummaryMetric label="Investasi Project" value="Rp312,5 jt" tone="green" />
      </div>

      <div className="customer-project-layout">
        <section>
          <div className="segmented-control project-tabs">
            {[
              ["all", "Semua"],
              ["open", "Mencari Arsitek"],
              ["in_progress", "Sedang Berjalan"],
              ["completed", "Selesai"],
            ].map(([value, label]) => (
              <button
                className={filter === value ? "active" : ""}
                key={value}
                onClick={() =>
                  setFilter(value as "all" | "open" | "in_progress" | "completed")
                }
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="managed-project-list">
            {filtered.map((project) => (
              <article className="managed-project-card" key={project.id}>
                <img alt="" src={project.image} />
                <div className="managed-project-main">
                  <div className="managed-card-top">
                    <span className={`status-pill ${project.status}`}>
                      {statusLabel(project.status)}
                    </span>
                    <button aria-label="Opsi project" type="button">
                      •••
                    </button>
                  </div>
                  <h2>{project.title}</h2>
                  <div className="project-facts">
                    <span>⌖ {project.location}</span>
                    <span>◷ Deadline {project.deadline}</span>
                  </div>
                  {project.status === "open" ? (
                    <div className="applicant-preview">
                      <div className="avatar-stack" aria-hidden="true">
                        <span>CM</span>
                        <span>RW</span>
                        <span>DP</span>
                      </div>
                      <div>
                        <strong>{project.proposals} arsitek melamar</strong>
                        <span>3 proposal baru sejak terakhir dilihat</span>
                      </div>
                    </div>
                  ) : (
                    <div className="progress-block">
                      <div>
                        <span>Progress keseluruhan</span>
                        <strong>{project.progress}%</strong>
                      </div>
                      <div className="progress-track">
                        <span style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
                <div className="managed-project-side">
                  <span>Budget</span>
                  <strong>{formatCurrency(project.budgetMax)}</strong>
                  {project.architectName && (
                    <div className="assigned-architect">
                      <span className="avatar small">CM</span>
                      <div>
                        <span>Arsitek</span>
                        <strong>{project.architectName}</strong>
                      </div>
                    </div>
                  )}
                  <button
                    className="primary-button compact full"
                    onClick={() => onOpen(project)}
                    type="button"
                  >
                    Kelola Project
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="customer-project-sidebar">
          <section className="next-step-card">
            <span className="eyebrow blue">Yang perlu Anda lakukan</span>
            <h3>Tinjau revisi denah lantai dua</h3>
            <p>Citra mengirim pembaruan 18 menit lalu.</p>
            <button
              className="primary-button compact full"
              onClick={() => {
                const active = projects.find((project) => project.progress > 0);
                if (active) onOpen(active);
              }}
              type="button"
            >
              Buka Review
            </button>
          </section>
          <section className="support-card">
            <div className="support-icon">◌</div>
            <h3>Butuh bantuan project?</h3>
            <p>Project manager Archlink siap membantu setiap tahapan.</p>
            <button
              className="secondary-button full"
              onClick={onMessage}
              type="button"
            >
              Hubungi Support
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}

function SummaryMetric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <article className={`summary-metric ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>↗ 12% bulan ini</small>
    </article>
  );
}

const projectTabs: Array<{
  id: ProjectTab;
  label: string;
  icon: string;
}> = [
  { id: "summary", label: "Ringkasan Project", icon: "☷" },
  { id: "progress", label: "Progress & Timeline", icon: "▦" },
  { id: "feedback", label: "Feedback", icon: "▣" },
  { id: "revisions", label: "Revisi", icon: "↻" },
  { id: "payments", label: "Pembayaran", icon: "▭" },
  { id: "documents", label: "Dokumen Project", icon: "▱" },
  { id: "notes", label: "Catatan", icon: "▤" },
  { id: "activity", label: "Aktivitas", icon: "◷" },
];

type ArchitectWorkspaceProps = {
  projects: Project[];
  selectedProject: Project;
  onProjectChange: (project: Project) => void;
  onPayment: () => void;
  onUpload: () => void;
  onMessage: () => void;
};

export function ArchitectWorkspace({
  projects,
  selectedProject,
  onProjectChange,
  onPayment,
  onUpload,
  onMessage,
}: ArchitectWorkspaceProps) {
  const [tab, setTab] = useState<ProjectTab>("summary");

  const activeProjects = projects.filter(
    (project) => project.status === "in_progress" || project.status === "review",
  );

  return (
    <div className="project-workspace">
      <aside className="project-sidebar">
        <div className="project-picker">
          <span>Project aktif</span>
          <select
            onChange={(event) => {
              const project = projects.find(
                (candidate) => candidate.id === event.target.value,
              );
              if (project) onProjectChange(project);
            }}
            value={selectedProject.id}
          >
            {(activeProjects.length ? activeProjects : projects).map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>
        </div>
        <nav aria-label="Navigasi project">
          {projectTabs.map((item) => (
            <button
              className={tab === item.id ? "active" : ""}
              key={item.id}
              onClick={() => setTab(item.id)}
              type="button"
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
              {item.id === "feedback" && <small>2</small>}
            </button>
          ))}
        </nav>
        <section className="sidebar-support">
          <div className="support-icon">◌</div>
          <strong>Butuh Bantuan?</strong>
          <p>Tim support kami siap membantu anda 24/7</p>
          <button className="secondary-button full" onClick={onMessage} type="button">
            Chat dengan Support
          </button>
        </section>
      </aside>

      <section className="project-content">
        <header className="project-content-header">
          <div>
            <div className="breadcrumb">
              Project Kamu <span>›</span> {projectTabs.find((item) => item.id === tab)?.label}
            </div>
            <h1>{selectedProject.title}</h1>
            <div className="project-facts">
              <span>⌖ {selectedProject.location}</span>
              <span>◷ Deadline {selectedProject.deadline}</span>
              <span className={`status-pill ${selectedProject.status}`}>
                {statusLabel(selectedProject.status)}
              </span>
            </div>
          </div>
          <div className="header-actions">
            <button className="secondary-button" onClick={onMessage} type="button">
              <FigmaIcon name="messages" size={18} /> Pesan Client
            </button>
            <button className="primary-button compact" type="button">
              Preview Project
            </button>
          </div>
        </header>

        {tab === "summary" && (
          <ProjectSummary
            onPayment={onPayment}
            onTabChange={setTab}
            project={selectedProject}
          />
        )}
        {tab === "progress" && <ProjectProgress project={selectedProject} />}
        {tab === "feedback" && <ProjectFeedback onMessage={onMessage} />}
        {tab === "revisions" && <ProjectRevisions onUpload={onUpload} />}
        {tab === "payments" && (
          <ProjectPayments onPayment={onPayment} project={selectedProject} />
        )}
        {tab === "documents" && <ProjectDocuments onUpload={onUpload} />}
        {tab === "notes" && <ProjectNotes />}
        {tab === "activity" && <ProjectActivity />}
      </section>
    </div>
  );
}

function ProjectSummary({
  project,
  onPayment,
  onTabChange,
}: {
  project: Project;
  onPayment: () => void;
  onTabChange: (tab: ProjectTab) => void;
}) {
  return (
    <div className="project-tab-content">
      <div className="project-summary-row">
        <SummaryMetric label="Progress" value={`${project.progress}%`} tone="blue" />
        <SummaryMetric label="Sisa Waktu" value="42 hari" tone="amber" />
        <SummaryMetric label="Milestone" value="2 / 5" tone="purple" />
        <SummaryMetric label="Nilai Kontrak" value="Rp95 jt" tone="green" />
      </div>

      <div className="summary-grid">
        <section className="panel milestone-panel">
          <div className="panel-heading">
            <div>
              <h2>Progress & Milestone</h2>
              <p>Pembaruan terakhir hari ini, 09:26</p>
            </div>
            <button className="text-button" onClick={() => onTabChange("progress")} type="button">
              Lihat detail →
            </button>
          </div>
          <div className="large-progress">
            <div>
              <strong>{project.progress}%</strong>
              <span>Progress keseluruhan</span>
            </div>
            <div className="progress-track">
              <span style={{ width: `${project.progress}%` }} />
            </div>
          </div>
          <ol className="milestone-list">
            <MilestoneRow
              date="08 Jul"
              label="Brief & Riset Tapak"
              status="Selesai"
              tone="done"
            />
            <MilestoneRow
              date="20 Jul"
              label="Konsep Desain"
              status="Selesai"
              tone="done"
            />
            <MilestoneRow
              date="05 Agu"
              label="Pengembangan Desain"
              status="Sedang berjalan"
              tone="active"
            />
            <MilestoneRow
              date="22 Agu"
              label="Gambar Kerja"
              status="Berikutnya"
              tone="next"
            />
          </ol>
        </section>

        <aside className="panel client-card">
          <span className="eyebrow blue">Client</span>
          <div className="client-profile">
            <span className="avatar large">AS</span>
            <div>
              <h3>Alya Santoso</h3>
              <p>Customer terverifikasi</p>
            </div>
          </div>
          <dl>
            <div>
              <dt>Lokasi</dt>
              <dd>Bandung, Jawa Barat</dd>
            </div>
            <div>
              <dt>Respons rata-rata</dt>
              <dd>± 2 jam</dd>
            </div>
            <div>
              <dt>Project selesai</dt>
              <dd>3 project</dd>
            </div>
          </dl>
          <button className="secondary-button full" type="button">
            Lihat Brief Project
          </button>
        </aside>
      </div>

      <div className="summary-grid equal">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Tugas berikutnya</h2>
              <p>Prioritas yang perlu diselesaikan minggu ini.</p>
            </div>
          </div>
          <ul className="task-list">
            <li>
              <input aria-label="Tandai selesai" type="checkbox" />
              <div>
                <strong>Finalisasi layout lantai dua</strong>
                <span>Hari ini · Prioritas tinggi</span>
              </div>
              <span className="priority high">Tinggi</span>
            </li>
            <li>
              <input aria-label="Tandai selesai" type="checkbox" />
              <div>
                <strong>Unggah alternatif fasad</strong>
                <span>Besok · 3 file referensi</span>
              </div>
              <span className="priority medium">Sedang</span>
            </li>
            <li>
              <input aria-label="Tandai selesai" type="checkbox" />
              <div>
                <strong>Jadwalkan review bersama client</strong>
                <span>Jumat, 14:00 WIB</span>
              </div>
              <span className="priority low">Normal</span>
            </li>
          </ul>
        </section>
        <section className="panel next-payment">
          <span className="eyebrow blue">Pembayaran Berikutnya</span>
          <h2>Tahap 3 · Pengembangan Desain</h2>
          <strong>{formatCurrency(28_500_000)}</strong>
          <p>Dapat diajukan setelah milestone saat ini disetujui client.</p>
          <button className="primary-button full" onClick={onPayment} type="button">
            Lihat Detail Pembayaran
          </button>
        </section>
      </div>
    </div>
  );
}

function MilestoneRow({
  date,
  label,
  status,
  tone,
}: {
  date: string;
  label: string;
  status: string;
  tone: string;
}) {
  return (
    <li className={tone}>
      <span className="milestone-dot">{tone === "done" ? "✓" : ""}</span>
      <time>{date}</time>
      <strong>{label}</strong>
      <span>{status}</span>
    </li>
  );
}

function ProjectProgress({ project }: { project: Project }) {
  const [progress, setProgress] = useState(project.progress || 62);
  const stages = [
    { title: "Brief & Riset", progress: 100, date: "8 Jul 2026" },
    { title: "Konsep Desain", progress: 100, date: "20 Jul 2026" },
    { title: "Pengembangan Desain", progress, date: "5 Agu 2026" },
    { title: "Gambar Kerja", progress: 0, date: "22 Agu 2026" },
    { title: "Finalisasi", progress: 0, date: "30 Agu 2026" },
  ];

  return (
    <div className="project-tab-content">
      <section className="panel timeline-hero">
        <div>
          <span className="eyebrow blue">Timeline Project</span>
          <h2>{progress}% selesai</h2>
          <p>Project berjalan sesuai jadwal. Estimasi selesai 30 Agustus 2026.</p>
        </div>
        <div className="timeline-ring" style={{ "--progress": progress } as React.CSSProperties}>
          <strong>{progress}%</strong>
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Milestone pekerjaan</h2>
            <p>Perbarui progress setelah setiap deliverable selesai.</p>
          </div>
          <button className="primary-button compact" type="button">
            + Tambah Milestone
          </button>
        </div>
        <div className="stage-list">
          {stages.map((stage, index) => (
            <article className="stage-card" key={stage.title}>
              <span className={`stage-index ${stage.progress === 100 ? "done" : ""}`}>
                {stage.progress === 100 ? "✓" : index + 1}
              </span>
              <div className="stage-main">
                <div>
                  <h3>{stage.title}</h3>
                  <span>Target {stage.date}</span>
                </div>
                <strong>{stage.progress}%</strong>
                <div className="progress-track">
                  <span style={{ width: `${stage.progress}%` }} />
                </div>
              </div>
              {index === 2 && (
                <label className="progress-editor">
                  Update
                  <input
                    max="100"
                    min="0"
                    onChange={(event) => setProgress(Number(event.target.value))}
                    type="range"
                    value={progress}
                  />
                </label>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectFeedback({ onMessage }: { onMessage: () => void }) {
  return (
    <div className="project-tab-content">
      <div className="feedback-layout">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Feedback Client</h2>
              <p>2 item membutuhkan respons Anda.</p>
            </div>
            <select defaultValue="open">
              <option value="open">Belum selesai</option>
              <option value="all">Semua feedback</option>
            </select>
          </div>
          <div className="feedback-list">
            <FeedbackItem
              author="Alya Santoso"
              body="Area kamar anak sudah baik. Bisakah bukaan jendela digeser agar meja belajar tidak terkena silau langsung?"
              file="Denah_Lantai_2_v3.pdf · Halaman 2"
              time="18 menit lalu"
            />
            <FeedbackItem
              author="Alya Santoso"
              body="Kami menyukai alternatif fasad B. Tolong eksplor warna material yang sedikit lebih hangat."
              file="Alternatif_Fasad.pdf · Halaman 5"
              time="Kemarin, 16:42"
            />
          </div>
        </section>
        <aside className="panel feedback-summary">
          <h3>Ringkasan Feedback</h3>
          <dl>
            <div>
              <dt>Terbuka</dt>
              <dd>2</dd>
            </div>
            <div>
              <dt>Selesai</dt>
              <dd>8</dd>
            </div>
            <div>
              <dt>Rata-rata respons</dt>
              <dd>3 jam</dd>
            </div>
          </dl>
          <button className="primary-button full" onClick={onMessage} type="button">
            Diskusikan di Pesan
          </button>
        </aside>
      </div>
    </div>
  );
}

function FeedbackItem({
  author,
  body,
  file,
  time,
}: {
  author: string;
  body: string;
  file: string;
  time: string;
}) {
  return (
    <article className="feedback-item">
      <div className="feedback-avatar">AS</div>
      <div>
        <div className="feedback-meta">
          <strong>{author}</strong>
          <span>{time}</span>
        </div>
        <p>{body}</p>
        <button className="file-chip" type="button">
          ▱ {file}
        </button>
        <div className="feedback-actions">
          <button className="secondary-button" type="button">
            Balas
          </button>
          <button className="text-button" type="button">
            Tandai selesai
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectRevisions({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="project-tab-content">
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Riwayat Revisi</h2>
            <p>Semua permintaan dan versi dokumen tersimpan rapi.</p>
          </div>
          <button className="primary-button compact" onClick={onUpload} type="button">
            + Unggah Versi Baru
          </button>
        </div>
        <div className="revision-list">
          {[
            ["R03", "Denah Lantai 2 — Penyesuaian bukaan", "Hari ini, 09:26", "Menunggu review"],
            ["R02", "Alternatif Fasad A & B", "22 Jul 2026", "Disetujui"],
            ["R01", "Konsep Zoning & Sirkulasi", "14 Jul 2026", "Disetujui"],
          ].map(([version, title, date, status]) => (
            <article className="revision-row" key={version}>
              <span className="revision-version">{version}</span>
              <div>
                <h3>{title}</h3>
                <span>{date}</span>
              </div>
              <span className={status === "Disetujui" ? "status-pill completed" : "status-pill review"}>
                {status}
              </span>
              <button className="secondary-button" type="button">
                Lihat File
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectPayments({
  project,
  onPayment,
}: {
  project: Project;
  onPayment: () => void;
}) {
  return (
    <div className="project-tab-content">
      <div className="project-summary-row">
        <SummaryMetric label="Nilai Kontrak" value="Rp95 jt" tone="blue" />
        <SummaryMetric label="Sudah Dibayar" value="Rp38 jt" tone="green" />
        <SummaryMetric label="Sedang Ditahan" value="Rp28,5 jt" tone="amber" />
        <SummaryMetric label="Sisa Kontrak" value="Rp28,5 jt" tone="purple" />
      </div>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Jadwal Pembayaran</h2>
            <p>Pembayaran dilepas setelah milestone disetujui client.</p>
          </div>
          <button className="primary-button compact" onClick={onPayment} type="button">
            Ajukan Pembayaran
          </button>
        </div>
        <div className="payment-stage-list">
          {[
            ["Tahap 1", "Brief & Riset Tapak", 19_000_000, "Dibayar", "8 Jul 2026"],
            ["Tahap 2", "Konsep Desain", 19_000_000, "Dibayar", "20 Jul 2026"],
            ["Tahap 3", "Pengembangan Desain", 28_500_000, "Dana ditahan", "5 Agu 2026"],
            ["Tahap 4", "Gambar Kerja & Finalisasi", 28_500_000, "Belum tersedia", project.deadline],
          ].map(([stage, label, amount, status, date]) => (
            <article className="payment-stage" key={String(stage)}>
              <div>
                <span>{stage}</span>
                <h3>{label}</h3>
                <small>Target {String(date)}</small>
              </div>
              <strong>{formatCurrency(Number(amount))}</strong>
              <span className={`status-pill ${status === "Dibayar" ? "completed" : "review"}`}>
                {status}
              </span>
              <button className="text-button" type="button">
                Detail →
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectDocuments({ onUpload }: { onUpload: () => void }) {
  const [query, setQuery] = useState("");
  const documents = useMemo(
    () =>
      [
        ["Denah_Lantai_2_v3.pdf", "PDF · 8,4 MB", "Hari ini, 09:26", "Revisi"],
        ["Alternatif_Fasad_AB.pdf", "PDF · 12,1 MB", "22 Jul 2026", "Disetujui"],
        ["Model_3D_Sketchup.skp", "SKP · 42,8 MB", "20 Jul 2026", "Terbaru"],
        ["Brief_Project_Final.pdf", "PDF · 3,2 MB", "8 Jul 2026", "Referensi"],
      ].filter(([name]) => name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <div className="project-tab-content">
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Dokumen Project</h2>
            <p>Kelola deliverable, referensi, dan arsip project.</p>
          </div>
          <button className="primary-button compact" onClick={onUpload} type="button">
            + Unggah Dokumen
          </button>
        </div>
        <label className="document-search">
          <FigmaIcon name="search" size={20} />
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama dokumen"
            value={query}
          />
        </label>
        <div className="document-table">
          <div className="document-row document-head">
            <span>Nama file</span>
            <span>Terakhir diubah</span>
            <span>Status</span>
            <span />
          </div>
          {documents.map(([name, detail, date, status]) => (
            <div className="document-row" key={name}>
              <div>
                <span className="file-icon">▱</span>
                <div>
                  <strong>{name}</strong>
                  <small>{detail}</small>
                </div>
              </div>
              <span>{date}</span>
              <span className="status-pill completed">{status}</span>
              <button aria-label={`Opsi ${name}`} type="button">
                •••
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectNotes() {
  const [notes, setNotes] = useState([
    {
      id: "note-1",
      title: "Preferensi material client",
      body: "Client menyukai nuansa kayu natural, batu terang, dan warna hangat. Hindari material glossy.",
      time: "Kemarin",
    },
    {
      id: "note-2",
      title: "Catatan koordinasi struktur",
      body: "Posisi kolom area void perlu dikonfirmasi setelah layout lantai dua disetujui.",
      time: "20 Jul",
    },
  ]);
  const [draft, setDraft] = useState("");

  return (
    <div className="project-tab-content">
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Catatan Project</h2>
            <p>Catatan pribadi hanya dapat dilihat oleh Anda.</p>
          </div>
        </div>
        <form
          className="note-composer"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.trim()) return;
            setNotes((current) => [
              {
                id: crypto.randomUUID(),
                title: "Catatan baru",
                body: draft.trim(),
                time: "Baru saja",
              },
              ...current,
            ]);
            setDraft("");
          }}
        >
          <textarea
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Tulis keputusan, pengingat, atau detail penting…"
            value={draft}
          />
          <button className="primary-button compact" type="submit">
            Simpan Catatan
          </button>
        </form>
        <div className="notes-grid">
          {notes.map((note) => (
            <article className="note-card" key={note.id}>
              <span>{note.time}</span>
              <h3>{note.title}</h3>
              <p>{note.body}</p>
              <button className="text-button" type="button">
                Edit
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectActivity() {
  return (
    <div className="project-tab-content">
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Aktivitas Project</h2>
            <p>Jejak perubahan dan komunikasi project secara kronologis.</p>
          </div>
          <select defaultValue="all">
            <option value="all">Semua aktivitas</option>
            <option>Dokumen</option>
            <option>Pembayaran</option>
            <option>Feedback</option>
          </select>
        </div>
        <ol className="activity-feed">
          {[
            ["Hari ini, 09:42", "Milestone disetujui", "Alya menyetujui milestone Konsep Desain."],
            ["Hari ini, 09:26", "Dokumen baru diunggah", "Denah_Lantai_2_v3.pdf ditambahkan ke revisi R03."],
            ["Kemarin, 16:42", "Feedback baru", "Client menambahkan catatan pada alternatif fasad."],
            ["22 Jul, 13:18", "Pembayaran berhasil", "Pembayaran Tahap 2 sebesar Rp19.000.000 berhasil."],
            ["20 Jul, 11:03", "Milestone selesai", "Konsep Desain ditandai selesai oleh Budi Raharjo."],
          ].map(([time, title, detail]) => (
            <li key={time + title}>
              <span className="activity-dot" />
              <time>{time}</time>
              <div>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function statusLabel(status: Project["status"]) {
  switch (status) {
    case "open":
      return "Mencari Arsitek";
    case "in_progress":
      return "Sedang Berjalan";
    case "review":
      return "Menunggu Review";
    case "completed":
      return "Selesai";
    default:
      return "Dibatalkan";
  }
}
