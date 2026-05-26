import type { Role } from "@/types";

const permissions: Record<Role, string[]> = {
  Admin:   ["users:read","users:write","users:delete","settings:write","analytics:read","api:manage"],
  Manager: ["users:read","users:write","analytics:read"],
  Editor:  ["users:read","analytics:read"],
  Viewer:  ["analytics:read"],
};

export function can(role: Role | undefined, action: string): boolean {
  if (!role) return false;
  return permissions[role]?.includes(action) ?? false;
}

export function getRoleColor(role: Role): string {
  const map: Record<Role, string> = {
    Admin:   "#6C63FF",
    Manager: "#00D9B0",
    Editor:  "#FFBB33",
    Viewer:  "#38BDF8",
  };
  return map[role];
}

export function getRoleBg(role: Role): string {
  const map: Record<Role, string> = {
    Admin:   "rgba(108,99,255,0.15)",
    Manager: "rgba(0,217,176,0.14)",
    Editor:  "rgba(255,187,51,0.15)",
    Viewer:  "rgba(56,189,248,0.15)",
  };
  return map[role];
}
