"use client";
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { formatCurrency, TRANSACTIONS } from "./data";
import { FigmaIcon } from "./FigmaIcon";
import type { Message, Project, Thread, Transaction } from "./types";

type FinanceDashboardProps = {
  transactions: Transaction[];
  onWithdraw: () => void;
};

export function FinanceDashboard({
  transactions,
  onWithdraw,
}: FinanceDashboardProps) {
  const chartValues = [10, 14, 26, 30, 68, 78, 100, 82, 90, 62, 79, 72];
  const netValues = [7, 10, 18, 21, 48, 57, 75, 58, 62, 39, 52, 51];

  return (
    <div className="finance-layout page-container">
      <aside className="finance-side-nav">
        <h3>Kelola Keuangan</h3>
        {[
          ["Ringkasan Project", "active"],
          ["Progress & Timeline", ""],
          ["Revisi & Feedback", ""],
          ["Pembayaran", ""],
          ["Dokumen Project", ""],
          ["Catatan", ""],
          ["Aktivitas", ""],
        ].map(([label, active]) => (
          <button className={active} key={label} type="button">
            <span>▤</span> {label}
          </button>
        ))}
        <div className="sidebar-support">
          <div className="support-icon">◌</div>
          <strong>Butuh Bantuan?</strong>
          <p>Tim support kami siap membantu anda 24/7</p>
          <button className="secondary-button full" type="button">
            Chat dengan Support
          </button>
        </div>
      </aside>

      <div className="finance-content">
        <div className="page-heading compact-heading">
          <div>
            <h1>Kelola Keuangan</h1>
            <p>Pantau pemasukan, pencairan, dan status pembayaran project Anda.</p>
          </div>
        </div>

        <div className="finance-metrics">
          <FinanceMetric label="Saldo Tersedia" value="Rp48.750.000" tone="green" />
          <FinanceMetric label="Dana Diproses" value="Rp27.350.000" tone="amber" />
          <FinanceMetric label="Dana Ditahan" value="Rp18.200.000" tone="orange" />
          <FinanceMetric label="Total Pendapatan" value="Rp316.500.000" tone="blue" />
          <FinanceMetric label="Pendapatan Bersih" value="Rp289.350.000" tone="purple" />
          <FinanceMetric label="Akan Cair" value="Rp75.100.000" tone="teal" />
        </div>

        <div className="finance-dashboard-grid">
          <section className="panel income-panel">
            <div className="panel-heading">
              <div>
                <h2>Grafik Pendapatan</h2>
                <div className="chart-legend">
                  <span><i className="gross" /> Pendapatan Bruto</span>
                  <span><i className="net" /> Pendapatan Bersih</span>
                </div>
              </div>
              <div className="chart-periods">
                <button type="button">7 Hari</button>
                <button className="active" type="button">30 Hari</button>
                <button type="button">3 Bulan</button>
                <button type="button">1 Tahun</button>
              </div>
            </div>
            <div className="income-chart">
              <div className="chart-y-labels" aria-hidden="true">
                <span>Rp6 jt</span>
                <span>Rp4,5 jt</span>
                <span>Rp3 jt</span>
                <span>Rp1,5 jt</span>
                <span>Rp0</span>
              </div>
              <div className="chart-plot">
                {chartValues.map((value, index) => (
                  <div className="chart-column" key={`${value}-${index}`}>
                    <span className="gross-bar" style={{ height: `${value}%` }} />
                    <span className="net-bar" style={{ height: `${netValues[index]}%` }} />
                    <small>{index % 2 === 0 ? `${25 + index * 2} Jul` : ""}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="chart-summary">
              <div>
                <span>Pendapatan Bruto (30 Hari)</span>
                <strong>Rp87.450.000</strong>
                <small>↑ 24,8% vs 30 hari sebelumnya</small>
              </div>
              <div>
                <span>Pendapatan Bersih (30 Hari)</span>
                <strong>Rp79.850.000</strong>
                <small>↑ 21,6% vs 30 hari sebelumnya</small>
              </div>
              <div>
                <span>Rata-rata Harian</span>
                <strong>Rp2.661.667</strong>
                <small>↑ 18,3% vs 30 hari sebelumnya</small>
              </div>
            </div>
          </section>

          <aside className="panel withdrawal-status">
            <div className="panel-heading">
              <h2>Status Pencairan</h2>
              <button className="text-button" type="button">
                Lihat Semua
              </button>
            </div>
            {[
              ["BRI •••• 1234", "25.000.000", "Berhasil"],
              ["BCA •••• 5678", "18.500.000", "Berhasil"],
              ["Mandiri •••• 9012", "30.000.000", "Diproses"],
              ["BNI •••• 3456", "22.750.000", "Menunggu"],
            ].map(([bank, value, status]) => (
              <div className="bank-row" key={bank}>
                <span className="bank-logo">{bank.slice(0, 3)}</span>
                <div>
                  <strong>{bank}</strong>
                  <small>23 Jul 2026 · 10:30</small>
                </div>
                <div>
                  <strong>Rp{value}</strong>
                  <span className={`status-pill ${status === "Berhasil" ? "completed" : "review"}`}>
                    {status}
                  </span>
                </div>
              </div>
            ))}
          </aside>
        </div>

        <div className="finance-dashboard-grid">
          <TransactionTable transactions={transactions} />
          <aside className="panel finance-insights">
            <h2>Insight Keuangan</h2>
            <p>Ringkasan bulan ini</p>
            <dl>
              <div>
                <dt>Pendapatan Bruto</dt>
                <dd>Rp87.450.000</dd>
              </div>
              <div>
                <dt>Pendapatan Bersih</dt>
                <dd>Rp79.850.000</dd>
              </div>
              <div>
                <dt>Transaksi Berhasil</dt>
                <dd>6</dd>
              </div>
              <div>
                <dt>Rata-rata Biaya Layanan</dt>
                <dd>5,02%</dd>
              </div>
            </dl>
            <h3>Tips Keuangan</h3>
            <ul>
              <li>
                <strong>Optimalkan Arus Kas</strong>
                <span>Ajukan penarikan rutin untuk menjaga likuiditas.</span>
              </li>
              <li>
                <strong>Perhatikan Jadwal Pencairan</strong>
                <span>Dana masuk 7 hari kerja setelah persetujuan.</span>
              </li>
              <li>
                <strong>Kurangi Biaya Layanan</strong>
                <span>Selesaikan project tepat waktu untuk level Pro.</span>
              </li>
            </ul>
          </aside>
        </div>

        <div className="finance-cta-row">
          <section className="panel">
            <div>
              <strong>Butuh dana lebih cepat?</strong>
              <span>Ajukan penarikan dari saldo tersedia sekarang.</span>
            </div>
            <button className="primary-button compact" onClick={onWithdraw} type="button">
              Ajukan Penarikan
            </button>
          </section>
          <section className="panel">
            <div>
              <strong>Unduh Laporan Keuangan</strong>
              <span>Dapatkan laporan transaksi dalam format PDF atau Excel.</span>
            </div>
            <button className="secondary-button" type="button">
              ↓ Unduh Laporan
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

function FinanceMetric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <article className={`finance-metric ${tone}`}>
      <div>
        <span>{label} ⓘ</span>
        <i />
      </div>
      <strong>{value}</strong>
      <small>Total bulan berjalan</small>
    </article>
  );
}

function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  return (
    <section className="panel transaction-panel">
      <div className="panel-heading">
        <h2>Transaksi Terbaru</h2>
        <button className="secondary-button" type="button">
          Lihat Semua Transaksi
        </button>
      </div>
      <div className="transaction-table">
        <div className="transaction-row transaction-head">
          <span>Tanggal</span>
          <span>Project</span>
          <span>Jenis Transaksi</span>
          <span>Jumlah Bersih</span>
          <span>Status</span>
        </div>
        {transactions.map((transaction) => (
          <div className="transaction-row" key={transaction.id}>
            <span>{transaction.date}</span>
            <strong>{transaction.project}</strong>
            <span>{transaction.type}</span>
            <strong>{formatCurrency(transaction.amount - transaction.fee)}</strong>
            <span className={`status-pill ${transaction.status === "Berhasil" ? "completed" : transaction.status === "Ditahan" ? "cancelled" : "review"}`}>
              {transaction.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CustomerPayments({
  projects,
  onPay,
}: {
  projects: Project[];
  onPay: () => void;
}) {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <span className="eyebrow blue">Pembayaran aman</span>
          <h1>Kelola pembayaran per milestone</h1>
          <p>Dana disimpan aman dan dilepas setelah hasil Anda setujui.</p>
        </div>
      </div>
      <div className="project-summary-row">
        <FinanceMetric label="Dana dalam Escrow" value="Rp46.700.000" tone="blue" />
        <FinanceMetric label="Perlu Persetujuan" value="Rp28.500.000" tone="amber" />
        <FinanceMetric label="Sudah Dibayarkan" value="Rp95.250.000" tone="green" />
        <FinanceMetric label="Pengembalian" value="Rp0" tone="purple" />
      </div>
      <div className="payment-project-grid">
        {projects.filter((project) => project.status !== "open").map((project) => (
          <article className="panel customer-payment-card" key={project.id}>
            <img alt="" src={project.image} />
            <div>
              <span className={`status-pill ${project.status}`}>
                {project.status === "review" ? "Perlu persetujuan" : "Aktif"}
              </span>
              <h2>{project.title}</h2>
              <p>{project.architectName ?? "Arsitek terpilih"} · {project.location}</p>
              <div className="payment-progress">
                <div>
                  <span>Kontrak</span>
                  <strong>{formatCurrency(project.budgetMax)}</strong>
                </div>
                <div>
                  <span>Terbayar</span>
                  <strong>{formatCurrency(Math.round(project.budgetMax * 0.4))}</strong>
                </div>
                <div>
                  <span>Milestone</span>
                  <strong>2 / 5</strong>
                </div>
              </div>
              <button className="primary-button full" onClick={onPay} type="button">
                {project.status === "review" ? "Tinjau & Setujui Pembayaran" : "Lihat Jadwal Pembayaran"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function TransactionHistory({
  transactions = TRANSACTIONS,
}: {
  transactions?: Transaction[];
}) {
  const [query, setQuery] = useState("");
  const filtered = transactions.filter(
    (transaction) =>
      transaction.project.toLowerCase().includes(query.toLowerCase()) ||
      transaction.type.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <span className="eyebrow blue">Riwayat Transaksi</span>
          <h1>Semua aktivitas pembayaran Anda</h1>
          <p>Telusuri invoice, pembayaran milestone, refund, dan biaya layanan.</p>
        </div>
        <button className="secondary-button" type="button">
          ↓ Unduh Laporan
        </button>
      </div>
      <section className="panel">
        <div className="history-toolbar">
          <label>
            <FigmaIcon name="search" size={20} />
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari project atau transaksi"
              value={query}
            />
          </label>
          <select defaultValue="all">
            <option value="all">Semua status</option>
            <option>Berhasil</option>
            <option>Diproses</option>
            <option>Ditahan</option>
          </select>
          <select defaultValue="30">
            <option value="30">30 hari terakhir</option>
            <option value="90">90 hari terakhir</option>
            <option value="365">1 tahun terakhir</option>
          </select>
        </div>
        <TransactionTable transactions={filtered} />
      </section>
    </div>
  );
}

type ChatCenterProps = {
  threads: Thread[];
  messages: Message[];
  onSend: (threadId: string, body: string) => void;
  onUpload: () => void;
};

export function ChatCenter({
  threads,
  messages,
  onSend,
  onUpload,
}: ChatCenterProps) {
  const [activeThreadId, setActiveThreadId] = useState(threads[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const [threadQuery, setThreadQuery] = useState("");
  const activeThread =
    threads.find((thread) => thread.id === activeThreadId) ?? threads[0];
  const activeMessages = useMemo(
    () => messages.filter((message) => message.threadId === activeThreadId),
    [activeThreadId, messages],
  );

  return (
    <div className="chat-layout">
      <aside className="chat-sidebar">
        <div className="chat-sidebar-head">
          <div>
            <span className="eyebrow blue">Pesan</span>
            <h1>Inbox</h1>
          </div>
          <button aria-label="Pesan baru" className="icon-button" type="button">
            +
          </button>
        </div>
        <label className="thread-search">
          <FigmaIcon name="search" size={19} />
          <input
            onChange={(event) => setThreadQuery(event.target.value)}
            placeholder="Cari percakapan"
            value={threadQuery}
          />
        </label>
        <div className="thread-list">
          {threads
            .filter((thread) =>
              thread.name.toLowerCase().includes(threadQuery.toLowerCase()),
            )
            .map((thread) => (
              <button
                className={thread.id === activeThreadId ? "active" : ""}
                key={thread.id}
                onClick={() => setActiveThreadId(thread.id)}
                type="button"
              >
                <span className="avatar">
                  {thread.initials}
                  {thread.online && <i className="online-dot" />}
                </span>
                <span className="thread-copy">
                  <span>
                    <strong>{thread.name}</strong>
                    <time>09:42</time>
                  </span>
                  <small>{thread.project}</small>
                  <span>
                    <em>{thread.preview}</em>
                    {thread.unread > 0 && (
                      <b className="unread-badge">{thread.unread}</b>
                    )}
                  </span>
                </span>
              </button>
            ))}
        </div>
      </aside>

      {activeThread ? (
        <section className="conversation">
          <header className="conversation-header">
            <div>
              <span className="avatar">{activeThread.initials}</span>
              <div>
                <h2>{activeThread.name}</h2>
                <span>
                  {activeThread.online ? "Online" : "Terakhir aktif 18 menit lalu"}
                </span>
              </div>
            </div>
            <div>
              <button aria-label="Cari dalam pesan" className="icon-button" type="button">
                <FigmaIcon name="search" size={21} />
              </button>
              <button className="project-context-button" type="button">
                {activeThread.project} ↗
              </button>
              <button aria-label="Opsi percakapan" className="icon-button" type="button">
                •••
              </button>
            </div>
          </header>
          <div className="conversation-context">
            <div>
              <span className="status-pill in_progress">Project aktif</span>
              <strong>{activeThread.project}</strong>
            </div>
            <button className="text-button" type="button">
              Buka workspace →
            </button>
          </div>
          <div aria-live="polite" className="message-stream">
            <div className="date-separator"><span>Hari ini</span></div>
            {activeMessages.length ? (
              activeMessages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))
            ) : (
              <div className="empty-conversation">
                <div className="empty-icon">
                  <FigmaIcon name="messages" size={32} />
                </div>
                <h3>Mulai percakapan</h3>
                <p>Diskusikan scope, jadwal, atau keputusan project di sini.</p>
              </div>
            )}
          </div>
          <form
            className="message-composer"
            onSubmit={(event) => {
              event.preventDefault();
              if (!draft.trim()) return;
              onSend(activeThread.id, draft.trim());
              setDraft("");
            }}
          >
            <button aria-label="Unggah lampiran" onClick={onUpload} type="button">
              +
            </button>
            <textarea
              aria-label="Tulis pesan"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  if (draft.trim()) {
                    onSend(activeThread.id, draft.trim());
                    setDraft("");
                  }
                }
              }}
              placeholder="Tulis pesan…"
              rows={1}
              value={draft}
            />
            <button aria-label="Kirim pesan" className="send-button" type="submit">
              ➤
            </button>
          </form>
        </section>
      ) : (
        <section className="empty-conversation">
          <h2>Pilih percakapan</h2>
        </section>
      )}

      <aside className="chat-details">
        <div className="chat-profile">
          <span className="avatar large">{activeThread?.initials}</span>
          <h3>{activeThread?.name}</h3>
          <p>{activeThread?.project}</p>
        </div>
        <div className="chat-detail-section">
          <h4>Detail Project</h4>
          <dl>
            <div><dt>Status</dt><dd>Aktif</dd></div>
            <div><dt>Progress</dt><dd>62%</dd></div>
            <div><dt>Deadline</dt><dd>30 Agu 2026</dd></div>
          </dl>
        </div>
        <div className="chat-detail-section">
          <h4>File bersama</h4>
          <button type="button">▱ Denah_Lantai_2_v3.pdf</button>
          <button type="button">▱ Alternatif_Fasad.pdf</button>
          <button className="text-button" type="button">Lihat semua file →</button>
        </div>
      </aside>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.sender === "system") {
    return (
      <div className="system-message">
        <span>✓</span>
        {message.body}
        <time>{message.time}</time>
      </div>
    );
  }
  return (
    <div className={`message-row ${message.sender}`}>
      {message.sender === "them" && <span className="avatar small">CM</span>}
      <div className="message-bubble">
        <p>{message.body}</p>
        {message.kind === "document" && (
          <button className="message-file" type="button">
            <span>PDF</span>
            <div>
              <strong>Denah_Lantai_2_v3.pdf</strong>
              <small>8,4 MB · Klik untuk membuka</small>
            </div>
          </button>
        )}
        <time>{message.time} {message.sender === "me" ? "✓✓" : ""}</time>
      </div>
    </div>
  );
}
