"use client";

import { useEffect, useState } from "react";
import { Search, UserPlus, Pencil, Trash2 } from "lucide-react";
import Topbar from "@/components/ui/Topbar";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchUsers, removeUser, setSearch, setRoleFilter } from "@/store/slices/usersSlice";
import { getRoleColor, getRoleBg } from "@/lib/rbac";
import type { Role } from "@/types";

const ROLES = ["All","Admin","Manager","Editor","Viewer"];

export default function UsersPage() {
  const dispatch    = useAppDispatch();
  const { list, status, search, roleFilter } = useAppSelector((s) => s.users);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);

  const filtered = list.filter((u) => {
    const matchRole   = roleFilter === "All" || u.role === roleFilter;
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase())
                     || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  return (
    <>
      <Topbar title="Users" subtitle="Manage roles, plans, and access." />
      <div className="flex-1 p-6 overflow-y-auto space-y-4">

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white dark:bg-white/5 border border-[#E2E5EE] dark:border-[#252A36] rounded-lg px-3 py-2">
            <Search size={14} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => dispatch(setSearch(e.target.value))}
              placeholder="Search users…"
              className="bg-transparent text-sm text-gray-900 dark:text-white outline-none w-44 placeholder:text-gray-400"
            />
          </div>

          <div className="flex gap-1.5">
            {ROLES.map((r) => (
              <button
                key={r}
                onClick={() => dispatch(setRoleFilter(r))}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors"
                style={
                  roleFilter === r
                    ? { background: "#6C63FF", color: "#fff", borderColor: "#6C63FF" }
                    : { background: "transparent", color: "#7B8196", borderColor: "#252A36" }
                }
              >
                {r}
              </button>
            ))}
          </div>

          <div className="ml-auto">
            <button className="flex items-center gap-2 bg-[#6C63FF] hover:bg-[#5952e0] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
              <UserPlus size={14} />
              Invite User
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl overflow-hidden">
          {status === "loading" ? (
            <div className="flex items-center justify-center py-16 text-[#7B8196] text-sm">Loading…</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E5EE] dark:border-[#252A36]">
                  {["User","Role","Plan","Status","Actions"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-[#7B8196] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5EE]/50 dark:divide-[#252A36]/40">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: u.color }}>
                          {u.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">{u.name}</p>
                          <p className="text-xs text-gray-500 dark:text-[#7B8196]">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: getRoleBg(u.role as Role), color: getRoleColor(u.role as Role) }}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-[#E8EAF0]">{u.plan}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-[#22C55E]" : "bg-[#FF6B6B]"}`} />
                        <span className="text-sm text-gray-700 dark:text-[#E8EAF0]">{u.status}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-[#7B8196] hover:text-[#6C63FF] border border-[#E2E5EE] dark:border-[#252A36] px-2.5 py-1 rounded-lg transition-colors">
                          <Pencil size={11} /> Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirmDelete === u.id) {
                              dispatch(removeUser(u.id));
                              setConfirmDelete(null);
                            } else {
                              setConfirmDelete(u.id);
                            }
                          }}
                          className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border transition-colors"
                          style={
                            confirmDelete === u.id
                              ? { background: "#FF6B6B", color: "#fff", borderColor: "#FF6B6B" }
                              : { color: "#FF6B6B", borderColor: "#252A36" }
                          }
                        >
                          <Trash2 size={11} />
                          {confirmDelete === u.id ? "Confirm?" : "Remove"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p className="text-xs text-gray-500 dark:text-[#7B8196]">
          Showing {filtered.length} of {list.length} users
        </p>
      </div>
    </>
  );
}
