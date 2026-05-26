"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BarChart3, Users, Settings,
  Zap, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebar } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard",  label: "Dashboard",  icon: LayoutDashboard },
  { href: "/analytics",  label: "Analytics",  icon: BarChart3 },
  { href: "/users",      label: "Users",      icon: Users },
  { href: "/settings",   label: "Settings",   icon: Settings },
];

export default function Sidebar() {
  const dispatch   = useAppDispatch();
  const pathname   = usePathname();
  const open       = useAppSelector((s) => s.ui.sidebarOpen);

  return (
    <aside
      className={cn(
        "flex flex-col flex-shrink-0 h-screen sticky top-0 transition-all duration-300 bg-white dark:bg-[#13161D] border-r border-[#E2E5EE] dark:border-[#252A36]",
        open ? "w-56" : "w-16"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[#E2E5EE] dark:border-[#252A36]">
        <div className="w-8 h-8 rounded-lg bg-[#6C63FF] flex items-center justify-center flex-shrink-0">
          <Zap size={16} color="#fff" />
        </div>
        {open && (
          <span className="font-bold text-[15px] text-gray-900 dark:text-white whitespace-nowrap">
            NexusAdmin
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-1 overflow-hidden">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium whitespace-nowrap",
                active
                  ? "bg-[rgba(108,99,255,0.15)] text-[#6C63FF]"
                  : "text-gray-500 dark:text-[#7B8196] hover:bg-gray-100 dark:hover:bg-white/5"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              {open && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User + Toggle */}
      <div className="border-t border-[#E2E5EE] dark:border-[#252A36]">
        {open && (
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-[#6C63FF] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              JD
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">John Doe</p>
              <p className="text-xs text-gray-500 dark:text-[#7B8196]">Super Admin</p>
            </div>
          </div>
        )}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="w-full flex items-center justify-center py-3 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
        >
          {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
    </aside>
  );
}
