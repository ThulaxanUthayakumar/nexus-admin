"use client";

import Sidebar from "@/components/ui/Sidebar";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { useAppSelector } from "@/store/hooks";

function DashboardShell({ children }: { children: React.ReactNode }) {
  const theme = useAppSelector((s) => s.ui.theme);

  return (
    <div className={theme}>
      <ThemeProvider>
        <div className="flex min-h-screen bg-[#F0F2F7] dark:bg-[#0D0F14]">
          <Sidebar />
          <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {children}
          </main>
        </div>
      </ThemeProvider>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
