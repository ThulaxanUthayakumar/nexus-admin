import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "@/components/providers/StoreProvider";

export const metadata: Metadata = {
  title: "NexusAdmin — SaaS Dashboard",
  description: "Professional SaaS Admin Dashboard built with Next.js, TypeScript, Tailwind, and Redux Toolkit",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0D0F14] text-white">
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
