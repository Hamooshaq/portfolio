"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatCurrency } from "./data";
import type { ModalType, Project, Role } from "./types";

type ModalLayerProps = {
  modal: ModalType;
  role: Role;
  project: Project | null;
  authenticated: boolean;
  onClose: () => void;
  onCreateProject: (project: Project) => void;
  onSubmitProposal: (project: Project, amount: number, duration: number) => void;
  onOpenPayment: () => void;
  onOpenApply: () => void;
};

export function ModalLayer({
  modal,
  role,
  project,
  authenticated,
  onClose,
  onCreateProject,
  onSubmitProposal,
  onOpenPayment,
  onOpenApply,
}: ModalLayerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modal) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("button, input, select, textarea")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      aria-label="Tutup dialog"
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        aria-modal="true"
        className={`modal-card modal-${modal}`}
        ref={dialogRef}
        role="dialog"
      >
        <button
          aria-label="Tutup dialog"
          className="modal-close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        {modal === "create-project" && (
          <CreateProjectModal
            authenticated={authenticated}
            onClose={onClose}
            onCreateProject={onCreateProject}
          />
        )}
        {modal === "project-detail" && project && (
          <ProjectDetailModal
            onApply={() => {
              if (role === "architect") {
                onOpenApply();
              }
            }}
            onClose={onClose}
            onPayment={onOpenPayment}
            project={project}
            role={role}
          />
        )}
        {modal === "apply" && project && (
          <ApplyModal
            onClose={onClose}
            onSubmit={(amount, duration) =>
              onSubmitProposal(project, amount, duration)
            }
            project={project}
          />
        )}
        {modal === "payment" && (
          <PaymentModal onClose={onClose} project={project} role={role} />
        )}
        {modal === "upload" && (
          <UploadModal
            authenticated={authenticated}
            onClose={onClose}
            project={project}
          />
        )}
        {modal === "withdraw" && <WithdrawModal onClose={onClose} />}
        {modal === "notifications" && <NotificationsModal onClose={onClose} />}
      </div>
    </div>
  );
}

function ModalHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="modal-header">
      <span className="eyebrow blue">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </header>
  );
}

function CreateProjectModal({
  authenticated,
  onClose,
  onCreateProject,
}: {
  authenticated: boolean;
  onClose: () => void;
  onCreateProject: (project: Project) => void;
}) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    category: "Rumah Tinggal",
    location: "Jakarta Selatan",
    description: "",
    budgetMin: "75000000",
    budgetMax: "125000000",
    deadline: "2026-10-30",
    tags: "Minimalis, 2 Lantai, Hemat Energi",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (step < 3) return;
    setError("");
    if (form.title.trim().length < 5 || form.description.trim().length < 20) {
      setError("Judul dan deskripsi project perlu dibuat lebih lengkap.");
      return;
    }
    const budgetMin = Number(form.budgetMin);
    const budgetMax = Number(form.budgetMax);
    if (!Number.isFinite(budgetMin) || !Number.isFinite(budgetMax) || budgetMin < 0 || budgetMax < budgetMin) {
      setError("Rentang budget belum valid.");
      return;
    }

    setSubmitting(true);
    try {
      if (authenticated) {
        const response = await fetch("/api/workspace", {
          body: JSON.stringify({
            action: "create-project",
            title: form.title,
            category: form.category,
            location: form.location,
            description: form.description,
            budgetMin,
            budgetMax,
            deadline: form.deadline,
          }),
          headers: { "content-type": "application/json" },
          method: "POST",
        });
        if (!response.ok) {
          const payload = (await response.json()) as { error?: string };
          throw new Error(payload.error ?? "Project gagal disimpan.");
        }
      }

      onCreateProject({
        id: crypto.randomUUID(),
        title: form.title.trim(),
        category: form.category,
        location: form.location,
        description: form.description.trim(),
        budgetMin,
        budgetMax,
        deadline: new Date(form.deadline).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        status: "open",
        progress: 0,
        image: "/archlink/figma/home-image-1.png",
        customerName: "Budi Raharjo",
        customerInitials: "BR",
        postedAt: "baru saja",
        proposals: 0,
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
          .slice(0, 4),
        verified: true,
      });
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Terjadi kesalahan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <ModalHeader
        description="Brief yang jelas membantu Anda menerima proposal yang lebih relevan."
        eyebrow={`Buat Project · Langkah ${step} dari 3`}
        title={
          step === 1
            ? "Ceritakan kebutuhan project"
            : step === 2
              ? "Tentukan budget dan jadwal"
              : "Tinjau sebelum dipublikasikan"
        }
      />

      <div className="modal-progress">
        <span className={step >= 1 ? "active" : ""} />
        <span className={step >= 2 ? "active" : ""} />
        <span className={step >= 3 ? "active" : ""} />
      </div>

      {step === 1 && (
        <div className="form-stack">
          <label>
            Judul project
            <input
              maxLength={120}
              onChange={(event) => update("title", event.target.value)}
              placeholder="Contoh: Rumah 2 lantai modern minimalis"
              required
              value={form.title}
            />
          </label>
          <div className="form-grid">
            <label>
              Kategori
              <select
                onChange={(event) => update("category", event.target.value)}
                value={form.category}
              >
                <option>Rumah Tinggal</option>
                <option>Renovasi</option>
                <option>Interior</option>
                <option>Villa</option>
                <option>Komersial</option>
              </select>
            </label>
            <label>
              Lokasi
              <input
                onChange={(event) => update("location", event.target.value)}
                required
                value={form.location}
              />
            </label>
          </div>
          <label>
            Deskripsi kebutuhan
            <textarea
              maxLength={2000}
              onChange={(event) => update("description", event.target.value)}
              placeholder="Jelaskan kondisi tapak, kebutuhan ruang, gaya, serta deliverable yang diharapkan."
              required
              rows={6}
              value={form.description}
            />
            <small>{form.description.length}/2.000 karakter</small>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="form-stack">
          <div className="form-grid">
            <label>
              Budget minimum
              <div className="currency-input">
                <span>Rp</span>
                <input
                  min="1000000"
                  onChange={(event) => update("budgetMin", event.target.value)}
                  required
                  type="number"
                  value={form.budgetMin}
                />
              </div>
            </label>
            <label>
              Budget maksimum
              <div className="currency-input">
                <span>Rp</span>
                <input
                  min="1000000"
                  onChange={(event) => update("budgetMax", event.target.value)}
                  required
                  type="number"
                  value={form.budgetMax}
                />
              </div>
            </label>
          </div>
          <label>
            Target selesai
            <input
              min="2026-08-01"
              onChange={(event) => update("deadline", event.target.value)}
              required
              type="date"
              value={form.deadline}
            />
          </label>
          <label>
            Tag project
            <input
              onChange={(event) => update("tags", event.target.value)}
              placeholder="Minimalis, 2 Lantai, 120 m²"
              value={form.tags}
            />
            <small>Pisahkan dengan koma, maksimal 4 tag.</small>
          </label>
          <div className="info-box">
            <strong>Estimasi rekomendasi Archlink</strong>
            <p>
              Project serupa biasanya menerima 8–15 proposal dalam 3 hari dengan
              budget desain Rp75–150 juta.
            </p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="project-review-card">
          <img alt="" src="/archlink/figma/home-image-1.png" />
          <div>
            <span className="status-pill open">Siap dipublikasikan</span>
            <h3>{form.title || "Project arsitektur Anda"}</h3>
            <p>{form.location} · {form.category}</p>
            <dl>
              <div>
                <dt>Budget</dt>
                <dd>
                  {formatCurrency(Number(form.budgetMin))} –{" "}
                  {formatCurrency(Number(form.budgetMax))}
                </dd>
              </div>
              <div>
                <dt>Target selesai</dt>
                <dd>{form.deadline}</dd>
              </div>
            </dl>
            <p>{form.description}</p>
          </div>
        </div>
      )}

      {error && <p className="form-error" role="alert">{error}</p>}

      <footer className="modal-footer">
        <button
          className="secondary-button"
          onClick={() => (step === 1 ? onClose() : setStep((current) => current - 1))}
          type="button"
        >
          {step === 1 ? "Batal" : "Kembali"}
        </button>
        {step < 3 ? (
          <button
            className="primary-button"
            key="next-step"
            onClick={() => setStep((current) => current + 1)}
            type="button"
          >
            Lanjutkan
          </button>
        ) : (
          <button key="publish-project" className="primary-button" disabled={submitting} type="submit">
            {submitting ? "Menyimpan…" : "Publikasikan Project"}
          </button>
        )}
      </footer>
    </form>
  );
}

function ProjectDetailModal({
  project,
  role,
  onApply,
  onPayment,
  onClose,
}: {
  project: Project;
  role: Role;
  onApply: () => void;
  onPayment: () => void;
  onClose: () => void;
}) {
  return (
    <div>
      <div className="detail-hero">
        <img alt="" src={project.image} />
        <div className="detail-hero-overlay">
          <span className={`status-pill ${project.status}`}>
            {project.status === "open" ? "Project Terbuka" : "Project Aktif"}
          </span>
          <h2>{project.title}</h2>
          <p>⌖ {project.location} · Diposting {project.postedAt}</p>
        </div>
      </div>
      <div className="detail-modal-grid">
        <section>
          <h3>Tentang Project</h3>
          <p>{project.description}</p>
          <h3>Ruang lingkup</h3>
          <ul className="check-list">
            <li>Konsep dan pengembangan desain arsitektur</li>
            <li>Denah, tampak, potongan, dan visualisasi 3D</li>
            <li>Gambar kerja utama dan rekomendasi material</li>
            <li>Koordinasi online hingga lima kali review</li>
          </ul>
          <h3>Referensi gaya</h3>
          <div className="tag-list">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </section>
        <aside>
          <div className="detail-budget-card">
            <span>Budget Client</span>
            <strong>
              {formatCurrency(project.budgetMin)} – {formatCurrency(project.budgetMax)}
            </strong>
            <dl>
              <div><dt>Deadline</dt><dd>{project.deadline}</dd></div>
              <div><dt>Proposal</dt><dd>{project.proposals} arsitek</dd></div>
              <div><dt>Kategori</dt><dd>{project.category}</dd></div>
            </dl>
            {role === "architect" && project.status === "open" ? (
              <button className="primary-button full" onClick={onApply} type="button">
                Lamar Project Ini
              </button>
            ) : project.status !== "open" ? (
              <button className="primary-button full" onClick={onPayment} type="button">
                Kelola Pembayaran
              </button>
            ) : (
              <button className="primary-button full" onClick={onClose} type="button">
                Lihat Proposal Masuk
              </button>
            )}
          </div>
          <div className="client-mini-card">
            <span className="avatar">{project.customerInitials}</span>
            <div>
              <strong>{project.customerName}</strong>
              <span>✓ Client terverifikasi</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ApplyModal({
  project,
  onClose,
  onSubmit,
}: {
  project: Project;
  onClose: () => void;
  onSubmit: (amount: number, duration: number) => void;
}) {
  const [amount, setAmount] = useState(project.budgetMin);
  const [duration, setDuration] = useState(45);
  const [message, setMessage] = useState(
    "Saya tertarik mengerjakan project ini dan memiliki pengalaman pada hunian modern minimalis dengan kebutuhan serupa.",
  );
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(amount, duration);
      }}
    >
      <ModalHeader
        description={project.title}
        eyebrow="Kirim Proposal"
        title="Tawarkan pendekatan terbaik Anda"
      />
      <div className="proposal-project-summary">
        <img alt="" src={project.image} />
        <div>
          <strong>{project.title}</strong>
          <span>{project.location}</span>
          <span>{formatCurrency(project.budgetMin)} – {formatCurrency(project.budgetMax)}</span>
        </div>
      </div>
      <div className="form-stack">
        <div className="form-grid">
          <label>
            Nilai penawaran
            <div className="currency-input">
              <span>Rp</span>
              <input
                min="1000000"
                onChange={(event) => setAmount(Number(event.target.value))}
                required
                type="number"
                value={amount}
              />
            </div>
          </label>
          <label>
            Durasi pekerjaan
            <div className="suffix-input">
              <input
                max="365"
                min="7"
                onChange={(event) => setDuration(Number(event.target.value))}
                required
                type="number"
                value={duration}
              />
              <span>hari</span>
            </div>
          </label>
        </div>
        <label>
          Cover letter
          <textarea
            maxLength={1200}
            onChange={(event) => setMessage(event.target.value)}
            rows={6}
            value={message}
          />
        </label>
        <div className="info-box">
          <strong>Biaya proposal: 10 Connect</strong>
          <p>Saldo setelah mengirim proposal: 135 Connect.</p>
        </div>
      </div>
      <footer className="modal-footer">
        <button className="secondary-button" onClick={onClose} type="button">
          Batal
        </button>
        <button className="primary-button" type="submit">
          Kirim Proposal
        </button>
      </footer>
    </form>
  );
}

function PaymentModal({
  project,
  role,
  onClose,
}: {
  project: Project | null;
  role: Role;
  onClose: () => void;
}) {
  const [confirmed, setConfirmed] = useState(false);
  if (confirmed) {
    return (
      <div className="success-state">
        <span className="success-icon">✓</span>
        <h2>{role === "customer" ? "Pembayaran disetujui" : "Pencairan diajukan"}</h2>
        <p>
          {role === "customer"
            ? "Dana milestone akan diproses ke arsitek. Bukti transaksi tersimpan otomatis."
            : "Client akan menerima permintaan persetujuan. Dana diproses setelah disetujui."}
        </p>
        <button className="primary-button full" onClick={onClose} type="button">
          Selesai
        </button>
      </div>
    );
  }
  return (
    <div>
      <ModalHeader
        description={project?.title ?? "Milestone Pengembangan Desain"}
        eyebrow="Pembayaran Milestone"
        title={role === "customer" ? "Tinjau pembayaran tahap 3" : "Ajukan pencairan tahap 3"}
      />
      <div className="payment-review">
        <dl>
          <div><dt>Nilai milestone</dt><dd>{formatCurrency(28_500_000)}</dd></div>
          <div><dt>Biaya layanan 5%</dt><dd>{formatCurrency(1_425_000)}</dd></div>
          <div className="payment-total">
            <dt>{role === "customer" ? "Total pembayaran" : "Dana bersih diterima"}</dt>
            <dd>{formatCurrency(role === "customer" ? 28_500_000 : 27_075_000)}</dd>
          </div>
        </dl>
        <div className="escrow-note">
          <strong>Perlindungan Archlink Escrow</strong>
          <p>Dana hanya dilepas setelah milestone dan deliverable diverifikasi.</p>
        </div>
        <label className="check-row">
          <input required type="checkbox" />
          Saya telah meninjau deliverable dan detail transaksi.
        </label>
      </div>
      <footer className="modal-footer">
        <button className="secondary-button" onClick={onClose} type="button">
          Batal
        </button>
        <button className="primary-button" onClick={() => setConfirmed(true)} type="button">
          {role === "customer" ? "Setujui & Bayar" : "Ajukan Pencairan"}
        </button>
      </footer>
    </div>
  );
}

function UploadModal({
  project,
  authenticated,
  onClose,
}: {
  project: Project | null;
  authenticated: boolean;
  onClose: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  async function upload() {
    if (!file) {
      setError("Pilih file terlebih dahulu.");
      return;
    }
    if (!authenticated) {
      setProgress(100);
      return;
    }
    const form = new FormData();
    form.set("projectId", project?.id ?? "general");
    form.set("file", file);
    setProgress(35);
    const response = await fetch("/api/uploads", { body: form, method: "POST" });
    if (!response.ok) {
      const payload = (await response.json()) as { error?: string };
      setError(payload.error ?? "File gagal diunggah.");
      setProgress(0);
      return;
    }
    setProgress(100);
  }

  return (
    <div>
      <ModalHeader
        description="PDF, DOCX, JPG, atau PNG maksimal 15 MB."
        eyebrow="Dokumen Project"
        title="Unggah file baru"
      />
      <label className="dropzone">
        <input
          accept=".pdf,.docx,.jpg,.jpeg,.png"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          type="file"
        />
        <span className="upload-icon">↑</span>
        <strong>{file ? file.name : "Klik untuk memilih atau tarik file ke sini"}</strong>
        <span>{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : "File akan disimpan aman di workspace project."}</span>
      </label>
      {progress > 0 && (
        <div className="upload-progress">
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <span>{progress === 100 ? "Upload selesai" : "Mengunggah…"}</span>
        </div>
      )}
      {error && <p className="form-error">{error}</p>}
      <footer className="modal-footer">
        <button className="secondary-button" onClick={onClose} type="button">
          Batal
        </button>
        <button className="primary-button" disabled={!file || progress === 100} onClick={upload} type="button">
          Unggah File
        </button>
      </footer>
    </div>
  );
}

function WithdrawModal({ onClose }: { onClose: () => void }) {
  const [amount, setAmount] = useState(25_000_000);
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <div className="success-state">
        <span className="success-icon">✓</span>
        <h2>Penarikan sedang diproses</h2>
        <p>{formatCurrency(amount)} akan masuk ke BRI •••• 1234 dalam 1–2 hari kerja.</p>
        <button className="primary-button full" onClick={onClose} type="button">Selesai</button>
      </div>
    );
  }
  return (
    <div>
      <ModalHeader
        description="Saldo tersedia Rp48.750.000"
        eyebrow="Ajukan Penarikan"
        title="Tarik pendapatan Anda"
      />
      <div className="form-stack">
        <label>
          Nominal penarikan
          <div className="currency-input">
            <span>Rp</span>
            <input
              max="48750000"
              min="50000"
              onChange={(event) => setAmount(Number(event.target.value))}
              type="number"
              value={amount}
            />
          </div>
        </label>
        <label>
          Rekening tujuan
          <select defaultValue="bri">
            <option value="bri">BRI •••• 1234 · Budi Raharjo</option>
            <option value="bca">BCA •••• 5678 · Budi Raharjo</option>
          </select>
        </label>
        <div className="payment-review">
          <dl>
            <div><dt>Nominal</dt><dd>{formatCurrency(amount)}</dd></div>
            <div><dt>Biaya transfer</dt><dd>Gratis</dd></div>
            <div className="payment-total"><dt>Total diterima</dt><dd>{formatCurrency(amount)}</dd></div>
          </dl>
        </div>
      </div>
      <footer className="modal-footer">
        <button className="secondary-button" onClick={onClose} type="button">Batal</button>
        <button className="primary-button" onClick={() => setDone(true)} type="button">Konfirmasi Penarikan</button>
      </footer>
    </div>
  );
}

function NotificationsModal({ onClose }: { onClose: () => void }) {
  return (
    <div>
      <ModalHeader
        description="3 pembaruan baru sejak kunjungan terakhir."
        eyebrow="Notifikasi"
        title="Tetap terhubung dengan project"
      />
      <div className="notification-list">
        <article className="unread">
          <span>▱</span>
          <div>
            <strong>Dokumen revisi baru diunggah</strong>
            <p>Citra mengunggah Denah_Lantai_2_v3.pdf.</p>
            <time>18 menit lalu</time>
          </div>
        </article>
        <article className="unread">
          <span>✓</span>
          <div>
            <strong>Milestone menunggu persetujuan</strong>
            <p>Konsep Desain siap untuk ditinjau.</p>
            <time>42 menit lalu</time>
          </div>
        </article>
        <article>
          <span>Rp</span>
          <div>
            <strong>Pembayaran berhasil</strong>
            <p>Pembayaran Tahap 2 telah selesai.</p>
            <time>Kemarin</time>
          </div>
        </article>
      </div>
      <footer className="modal-footer">
        <button className="secondary-button" onClick={onClose} type="button">Tutup</button>
        <button className="primary-button" type="button">Tandai Semua Dibaca</button>
      </footer>
    </div>
  );
}
