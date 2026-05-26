// ─── User & Auth ─────────────────────────────────────────────
export type Role = "Admin" | "Manager" | "Editor" | "Viewer";
export type Plan = "Enterprise" | "Pro" | "Starter";
export type Status = "Active" | "Inactive";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  plan: Plan;
  status: Status;
  avatar: string;
  color: string;
  createdAt: string;
}

// ─── Metrics ─────────────────────────────────────────────────
export interface Metrics {
  mrr: number;
  users: number;
  churn: number;
  uptime: number;
  revenueByMonth: number[];
  churnByMonth: number[];
  usersByMonth: number[];
}

// ─── Activity ────────────────────────────────────────────────
export type ActivityIcon = "shield" | "chart" | "user" | "alert" | "check";

export interface Activity {
  id: string;
  icon: ActivityIcon;
  label: string;
  sub: string;
  time: string;
  color: string;
}

// ─── API Responses ───────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
