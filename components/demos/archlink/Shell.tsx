"use client";

import { useState, type ReactNode } from "react";
import { Brand, FigmaIcon, type FigmaIconName } from "./FigmaIcon";
import type { Role, WorkspaceView } from "./types";

type ShellProps = {
  children: ReactNode;
  role: Role;
  view: WorkspaceView;
  displayName: string;
  search: string;
  unread: number;
  onSearch: (value: string) => void;
  onViewChange: (view: WorkspaceView) => void;
  onRoleChange: (role: Role) => void;
  onCreateProject: () => void;
  onNotifications: () => void;
};

type NavItem = {
  view: WorkspaceView;
  label: string;
  icon: FigmaIconName;
};

const customerNav: NavItem[] = [
  { view: "home", label: "Beranda", icon: "home" },
  { view: "architects", label: "List Arsitek", icon: "architects" },
  { view: "customer-projects", label: "Project Saya", icon: "projects" },
  { view: "payments", label: "Pembayaran", icon: "payments" },
  { view: "history", label: "Riwayat Transaksi", icon: "history" },
];

const architectNav: NavItem[] = [
  { view: "discover", label: "Temukan Project", icon: "projects" },
  { view: "architect-projects", label: "Project Kamu", icon: "projects" },
  { view: "finance", label: "Kelola Keuangan", icon: "payments" },
];

export function Shell({
  children,
  role,
  view,
  displayName,
  search,
  unread,
  onSearch,
  onViewChange,
  onRoleChange,
  onCreateProject,
  onNotifications,
}: ShellProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const navItems = role === "customer" ? customerNav : architectNav;
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          aria-label="Kembali ke beranda"
          className="brand-button"
          onClick={() => onViewChange(role === "customer" ? "home" : "discover")}
          type="button"
        >
          <Brand />
        </button>

        <label className="global-search">
          <FigmaIcon name="search" size={24} />
          <input
            aria-label="Cari proyek, arsitek, atau tender"
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Cari Project, Arsitek, Atau Tender"
            value={search}
          />
          {search && (
            <button
              aria-label="Hapus pencarian"
              className="search-clear"
              onClick={() => onSearch("")}
              type="button"
            >
              ×
            </button>
          )}
        </label>

        <div className="topbar-actions">
          <button
            aria-label="Buka notifikasi"
            className="icon-button notification-button"
            onClick={onNotifications}
            type="button"
          >
            <span aria-hidden="true">♧</span>
            <span className="notification-dot" />
          </button>
          <span className="topbar-separator" />
          <div className="profile-menu-wrap">
            <button
              aria-expanded={profileOpen}
              className="profile-trigger"
              onClick={() => setProfileOpen((current) => !current)}
              type="button"
            >
              <span className="avatar">{initials || "AR"}</span>
              <span className="profile-copy">
                <strong>{displayName}</strong>
                <span>{role === "customer" ? "Customer" : "Architect"}</span>
              </span>
              <span aria-hidden="true" className="chevron">
                ⌄
              </span>
            </button>
            {profileOpen && (
              <div className="profile-menu">
                <div className="profile-menu-head">
                  <span className="avatar small">{initials || "AR"}</span>
                  <div>
                    <strong>{displayName}</strong>
                    <span>Akun terverifikasi</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onRoleChange(role === "customer" ? "architect" : "customer");
                    setProfileOpen(false);
                  }}
                  type="button"
                >
                  Ganti ke mode {role === "customer" ? "Architect" : "Customer"}
                </button>
                <a href="/signout-with-chatgpt?return_to=/">Keluar</a>
              </div>
            )}
          </div>
        </div>
      </header>

      <nav aria-label="Navigasi utama" className="primary-nav">
        <div className="primary-nav-items">
          {navItems.map((item) => (
            <button
              className={item.view === view ? "active" : ""}
              key={item.view}
              onClick={() => onViewChange(item.view)}
              type="button"
            >
              <FigmaIcon name={item.icon} size={22} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="nav-utilities">
          <button
            className={view === "messages" ? "message-nav active" : "message-nav"}
            onClick={() => onViewChange("messages")}
            type="button"
          >
            <FigmaIcon name="messages" size={21} />
            Pesan
            {unread > 0 && <span className="unread-badge">{unread}</span>}
          </button>
          {role === "customer" && (
            <button
              className="primary-button compact"
              onClick={onCreateProject}
              type="button"
            >
              + Buat Project
            </button>
          )}
        </div>
      </nav>

      <main className="workspace-main">{children}</main>

      <nav aria-label="Navigasi mobile" className="mobile-nav">
        {navItems.slice(0, 3).map((item) => (
          <button
            className={item.view === view ? "active" : ""}
            key={item.view}
            onClick={() => onViewChange(item.view)}
            type="button"
          >
            <FigmaIcon name={item.icon} size={21} />
            <span>{item.label.split(" ")[0]}</span>
          </button>
        ))}
        <button
          className={view === "messages" ? "active" : ""}
          onClick={() => onViewChange("messages")}
          type="button"
        >
          <FigmaIcon name="messages" size={21} />
          <span>Pesan</span>
        </button>
      </nav>
    </div>
  );
}
