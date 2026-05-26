"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router   = useRouter();
  const [email,    setEmail]    = useState("admin@nexus.io");
  const [password, setPassword] = useState("admin123");
  const [show,     setShow]     = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Simulate auth (replace with signIn from next-auth)
    await new Promise((r) => setTimeout(r, 800));
    if (email === "admin@nexus.io" && password === "admin123") {
      router.push("/dashboard");
    } else {
      setError("Invalid email or password.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0F14] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#6C63FF] flex items-center justify-center">
            <Zap size={20} color="#fff" />
          </div>
          <span className="text-xl font-bold text-white">NexusAdmin</span>
        </div>

        <div className="bg-[#13161D] border border-[#252A36] rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-1">Welcome back</h2>
          <p className="text-sm text-[#7B8196] mb-6">Sign in to your admin account</p>

          {error && (
            <div className="bg-[rgba(255,107,107,0.12)] border border-[#FF6B6B]/30 text-[#FF6B6B] text-sm rounded-lg px-3 py-2 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#7B8196] uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-[#252A36] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-[#6C63FF] transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#7B8196] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-[#252A36] rounded-lg px-3 py-2.5 pr-10 text-sm text-white outline-none focus:border-[#6C63FF] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7B8196] hover:text-white transition-colors"
                >
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#6C63FF] hover:bg-[#5952e0] text-white font-semibold text-sm py-2.5 rounded-lg transition-colors disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="text-xs text-[#7B8196] text-center mt-4">
            Demo: <span className="text-white font-mono">admin@nexus.io</span> / <span className="text-white font-mono">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
