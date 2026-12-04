export type Role = "customer" | "architect";

export type ProjectStatus =
  | "open"
  | "in_progress"
  | "review"
  | "completed"
  | "cancelled";

export type Project = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  deadline: string;
  status: ProjectStatus;
  progress: number;
  image: string;
  customerName: string;
  customerInitials: string;
  architectName?: string;
  postedAt: string;
  proposals: number;
  tags: string[];
  verified: boolean;
};

export type Architect = {
  id: string;
  name: string;
  initials: string;
  role: string;
  location: string;
  rating: number;
  reviews: number;
  projects: number;
  experience: string;
  specialties: string[];
  available: boolean;
  bio: string;
  image: string;
};

export type Message = {
  id: string;
  threadId: string;
  sender: "me" | "them" | "system";
  body: string;
  time: string;
  kind?: "text" | "document" | "system";
};

export type Thread = {
  id: string;
  name: string;
  initials: string;
  project: string;
  preview: string;
  unread: number;
  online: boolean;
};

export type Transaction = {
  id: string;
  date: string;
  project: string;
  type: string;
  amount: number;
  fee: number;
  status: "Berhasil" | "Diproses" | "Ditahan" | "Menunggu";
};

export type WorkspaceView =
  | "home"
  | "architects"
  | "customer-projects"
  | "payments"
  | "history"
  | "discover"
  | "architect-projects"
  | "finance"
  | "messages";

export type ProjectTab =
  | "summary"
  | "progress"
  | "feedback"
  | "revisions"
  | "payments"
  | "documents"
  | "notes"
  | "activity";

export type ModalType =
  | "create-project"
  | "project-detail"
  | "apply"
  | "payment"
  | "upload"
  | "withdraw"
  | "notifications"
  | null;
