"use client";

import { Sun, Moon, Bell, Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleTheme } from "@/store/slices/uiSlice";

interface Props {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: Props) {
  const dispatch = useAppDispatch();
  const theme    = useAppSelector((s) => s.ui.theme);

  return (
    <header className="h-14 flex items-center px-6 gap-4 border-b border-[#E2E5EE] dark:border-[#252A36] bg-white dark:bg-[#13161D] sticky top-0 z-10">
      <div className="flex-1">
        <h1 className="text-base font-bold text-gray-900 dark:text-white leading-none">{title}</h1>
        {subtitle && <p className="text-xs text-gray-500 dark:text-[#7B8196] mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-gray-100 dark:bg-white/5 border border-[#E2E5EE] dark:border-[#252A36] rounded-lg px-3 py-1.5">
          <Search size={14} className="text-gray-400" />
          <input
            placeholder="Search…"
            className="bg-transparent text-sm text-gray-700 dark:text-white outline-none w-36 placeholder:text-gray-400"
          />
        </div>

        {/* Theme toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-[#7B8196] hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <button className="relative w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-[#7B8196] hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#6C63FF]" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-[#6C63FF] flex items-center justify-center text-xs font-bold text-white">
          JD
        </div>
      </div>
    </header>
  );
}
