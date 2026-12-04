"use client";
/* eslint-disable @next/next/no-img-element */

import { ARCHITECTS, formatCurrency } from "./data";
import { FigmaIcon } from "./FigmaIcon";
import type { Architect, Project } from "./types";

type ProjectCardProps = {
  project: Project;
  role: "customer" | "architect";
  compact?: boolean;
  onOpen: (project: Project) => void;
  onApply?: (project: Project) => void;
};

export function ProjectCard({
  project,
  role,
  compact = false,
  onOpen,
  onApply,
}: ProjectCardProps) {
  return (
    <article className={compact ? "project-card compact-card" : "project-card"}>
      <div className="project-image-wrap">
        <img alt="" className="project-image" src={project.image} />
        <span className={`status-pill ${project.status}`}>
          {project.status === "open"
            ? "Project Terbuka"
            : project.status === "in_progress"
              ? "Sedang Dikerjakan"
              : project.status === "review"
                ? "Menunggu Review"
                : "Selesai"}
        </span>
        <button aria-label="Simpan proyek" className="bookmark-button" type="button">
          ♧
        </button>
      </div>
      <div className="project-card-body">
        <div className="project-meta-top">
          <span className="verified-mark">✓</span>
          <span>{project.verified ? "Client Verified" : "Client"}</span>
          <span>•</span>
          <span>Diposting {project.postedAt}</span>
        </div>
        <h3>{project.title}</h3>
        <div className="project-facts">
          <span>⌖ {project.location}</span>
          <span>▱ Proposal: {project.proposals}+</span>
          <span>★ Rating 4.8</span>
        </div>
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {!compact && <p>{project.description}</p>}
        {project.progress > 0 && (
          <div className="progress-block">
            <div>
              <span>Progress Project</span>
              <strong>{project.progress}%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${project.progress}%` }} />
            </div>
          </div>
        )}
        <div className="project-card-footer">
          <div>
            <span>Budget Client</span>
            <strong>
              {formatCurrency(project.budgetMin)} –{" "}
              {formatCurrency(project.budgetMax)}
            </strong>
          </div>
          <div className="project-actions">
            {role === "architect" && project.status === "open" && onApply && (
              <button
                className="secondary-button"
                onClick={() => onApply(project)}
                type="button"
              >
                Lamar
              </button>
            )}
            <button
              className="primary-button compact"
              onClick={() => onOpen(project)}
              type="button"
            >
              <span aria-hidden="true">◉</span> Lihat Detail
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

type CustomerHomeProps = {
  projects: Project[];
  architects: Architect[];
  onOpenProject: (project: Project) => void;
  onOpenArchitects: () => void;
  onCreateProject: () => void;
};

export function CustomerHome({
  projects,
  architects,
  onOpenProject,
  onOpenArchitects,
  onCreateProject,
}: CustomerHomeProps) {
  return (
    <div className="page-stack">
      <section className="customer-hero">
        <div className="hero-copy">
          <span className="eyebrow">Bangun ruang yang benar-benar milik Anda</span>
          <h1>
            Ide terbaik dimulai dari <em>arsitek yang tepat.</em>
          </h1>
          <p>
            Temukan profesional terverifikasi, publikasikan brief, bandingkan
            proposal, dan kelola pekerjaan arsitektur dalam satu tempat.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={onCreateProject} type="button">
              Buat Project Sekarang
            </button>
            <button
              className="secondary-button light"
              onClick={onOpenArchitects}
              type="button"
            >
              Jelajahi Arsitek
            </button>
          </div>
          <div className="hero-proof">
            <div>
              <strong>Brief</strong>
              <span>Kebutuhan proyek</span>
            </div>
            <div>
              <strong>Proposal</strong>
              <span>Bandingkan pendekatan</span>
            </div>
            <div>
              <strong>Milestone</strong>
              <span>Ikuti perkembangan</span>
            </div>
          </div>
        </div>
        <div className="hero-collage" aria-hidden="true">
          <img className="hero-main-image" src="/archlink/figma/home-image-1.png" alt="" />
          <img className="hero-small-image top" src="/archlink/figma/home-image-2.png" alt="" />
          <img
            className="hero-small-image bottom"
            src="/archlink/figma/home-image-3.png"
            alt=""
          />
          <div className="hero-floating-card">
            <span className="verified-mark large">✓</span>
            <div>
              <strong>Profesional terverifikasi</strong>
              <span>Portofolio dan identitas telah ditinjau</span>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow blue">Project pilihan</span>
            <h2>Project terbaru di Archlink</h2>
            <p>Peluang desain yang sedang mencari talenta terbaik.</p>
          </div>
          <button className="text-button" type="button">
            Lihat semua <span>→</span>
          </button>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard
              compact
              key={project.id}
              onOpen={onOpenProject}
              project={project}
              role="customer"
            />
          ))}
        </div>
      </section>

      <section className="content-section tinted-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow blue">Talenta terpilih</span>
            <h2>Arsitek yang siap mewujudkan ide Anda</h2>
          </div>
          <button className="text-button" onClick={onOpenArchitects} type="button">
            Lihat semua <span>→</span>
          </button>
        </div>
        <div className="architect-grid">
          {architects.map((architect) => (
            <ArchitectCard architect={architect} key={architect.id} />
          ))}
        </div>
      </section>

      <section className="steps-section">
        <div>
          <span className="eyebrow blue">Sederhana dan aman</span>
          <h2>Dari ide menjadi ruang dalam empat langkah</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <h3>Ceritakan project Anda</h3>
            <p>Susun kebutuhan, budget, lokasi, dan target waktu.</p>
          </li>
          <li>
            <span>02</span>
            <h3>Terima proposal</h3>
            <p>Bandingkan pendekatan, biaya, serta portofolio arsitek.</p>
          </li>
          <li>
            <span>03</span>
            <h3>Kolaborasi terarah</h3>
            <p>Pantau milestone, berikan feedback, dan simpan dokumen.</p>
          </li>
          <li>
            <span>04</span>
            <h3>Bayar per tahap</h3>
            <p>Dana dilepas setelah hasil pekerjaan Anda setujui.</p>
          </li>
        </ol>
      </section>
    </div>
  );
}

export function ArchitectCard({ architect }: { architect: Architect }) {
  return (
    <article className="architect-card">
      <div className="architect-cover">
        <img alt="" src={architect.image} />
        <span className={architect.available ? "availability open" : "availability"}>
          {architect.available ? "Tersedia" : "Sibuk"}
        </span>
      </div>
      <div className="architect-card-body">
        <div className="architect-headline">
          <span className="avatar">{architect.initials}</span>
          <div>
            <h3>{architect.name}</h3>
            <p>{architect.role}</p>
          </div>
        </div>
        <div className="architect-stats">
          <span>
            <strong>★ {architect.rating}</strong>
            {architect.reviews} ulasan
          </span>
          <span>
            <strong>{architect.projects}</strong>
            project
          </span>
          <span>
            <strong>{architect.experience}</strong>
            pengalaman
          </span>
        </div>
        <div className="tag-list">
          {architect.specialties.map((specialty) => (
            <span key={specialty}>{specialty}</span>
          ))}
        </div>
        <p>{architect.bio}</p>
        <button className="secondary-button full" type="button">
          Lihat Profil
        </button>
      </div>
    </article>
  );
}

export function ArchitectDirectory({
  architects = ARCHITECTS,
}: {
  architects?: Architect[];
}) {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <span className="eyebrow blue">Profesional terverifikasi</span>
          <h1>Temukan arsitek terbaik untuk project Anda</h1>
          <p>
            Bandingkan spesialisasi, pengalaman, ketersediaan, dan portofolio.
          </p>
        </div>
        <button className="filter-toggle" type="button">
          ☷ Filter
        </button>
      </div>
      <div className="directory-layout">
        <aside className="filter-card sticky-card">
          <h3>Filter Arsitek</h3>
          <label>
            Lokasi
            <select defaultValue="">
              <option value="">Semua lokasi</option>
              <option>Jakarta</option>
              <option>Bandung</option>
              <option>Bali</option>
            </select>
          </label>
          <label>
            Spesialisasi
            <select defaultValue="">
              <option value="">Semua spesialisasi</option>
              <option>Hunian</option>
              <option>Interior</option>
              <option>Hospitality</option>
            </select>
          </label>
          <label>
            Rating minimum
            <input defaultValue="4.5" max="5" min="0" step="0.1" type="number" />
          </label>
          <label className="check-row">
            <input defaultChecked type="checkbox" />
            Hanya yang tersedia
          </label>
          <button className="primary-button full" type="button">
            Terapkan Filter
          </button>
        </aside>
        <div className="architect-grid directory-grid">
          {architects.map((architect) => (
            <ArchitectCard architect={architect} key={architect.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

type ArchitectDiscoverProps = {
  projects: Project[];
  onOpen: (project: Project) => void;
  onApply: (project: Project) => void;
  onFinance: () => void;
};

export function ArchitectDiscover({
  projects,
  onOpen,
  onApply,
  onFinance,
}: ArchitectDiscoverProps) {
  return (
    <div className="page-container">
      <div className="discover-layout">
        <section className="discover-feed">
          <div className="architect-banner">
            <div>
              <span>Pastikan orang melihat kamu</span>
              <h1>Naikkan kesempatan proposal kamu berada di posisi teratas</h1>
              <button className="secondary-button light" type="button">
                Pelajari Lebih Lanjut
              </button>
            </div>
            <div className="banner-illustration" aria-hidden="true">
              <span className="paper-clip" />
              <span className="paper-line one" />
              <span className="paper-line two" />
              <span className="paper-line three" />
              <span className="paper-line four" />
            </div>
          </div>

          <div className="feed-heading">
            <h2>Project yang mungkin kamu suka</h2>
            <p>Temukan proyek yang sesuai dengan keahlian dan portfolio Anda.</p>
          </div>

          <div className="segmented-control">
            <button className="active" type="button">
              Semua <span>{projects.length}</span>
            </button>
            <button type="button">
              Selesai <span>2</span>
            </button>
            <button type="button">
              Sedang dikerjakan <span>1</span>
            </button>
            <button type="button">
              Gagal <span>1</span>
            </button>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                onApply={onApply}
                onOpen={onOpen}
                project={project}
                role="architect"
              />
            ))}
          </div>
        </section>

        <aside className="discover-sidebar">
          <section className="balance-card">
            <span>Saldo Connect Anda</span>
            <strong>
              145 <small>◉</small>
            </strong>
            <div className="inline-status">
              <span>Aktif</span> Paket Pro
            </div>
            <p>Refill berikutnya: 28 Agustus</p>
            <div>
              <button className="primary-button compact" type="button">
                Topup Connect
              </button>
              <button className="secondary-button" type="button">
                Lihat Paket
              </button>
            </div>
          </section>
          <section className="filter-card">
            <h3>Filter Project</h3>
            <label>
              Lokasi
              <select defaultValue="">
                <option value="">Pilih Lokasi</option>
                <option>Jakarta</option>
                <option>Bandung</option>
                <option>Bali</option>
              </select>
            </label>
            <div className="dual-input">
              <label>
                Budget minimum
                <input placeholder="Rp0" type="text" />
              </label>
              <label>
                Maksimum
                <input placeholder="Rp250 jt" type="text" />
              </label>
            </div>
            <label>
              Kategori
              <select defaultValue="">
                <option value="">Pilih Kategori</option>
                <option>Rumah Tinggal</option>
                <option>Villa</option>
                <option>Renovasi</option>
              </select>
            </label>
            <div className="tag-list">
              <span>Minimalis ×</span>
              <span>Fungsional ×</span>
              <span>Modern ×</span>
            </div>
            <button className="primary-button full" type="button">
              Terapkan Filter
            </button>
          </section>
          <section className="quick-card">
            <h3>⚙ Quick Setting</h3>
            <button type="button">Portfolio ↗</button>
            <button type="button">Direct Contracts ↗</button>
            <button onClick={onFinance} type="button">
              Withdrawals ↗
            </button>
          </section>
          <section className="support-card">
            <div className="support-icon">◌</div>
            <h3>Butuh Bantuan?</h3>
            <p>Tim support kami siap membantu anda 24/7</p>
            <button className="secondary-button full" type="button">
              Chat dengan Support
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}

export function EmptySearch({ query }: { query: string }) {
  return (
    <section className="empty-state">
      <div className="empty-icon">
        <FigmaIcon name="search" size={34} />
      </div>
      <h2>Tidak ada hasil untuk “{query}”</h2>
      <p>Coba gunakan lokasi, kategori, atau nama proyek yang lebih umum.</p>
    </section>
  );
}
