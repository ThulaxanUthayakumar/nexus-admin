"use client";

import { useState } from "react";
import { Save, RefreshCw, Plus, Key } from "lucide-react";
import Topbar from "@/components/ui/Topbar";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleTheme } from "@/store/slices/uiSlice";

const MENU = ["General","Security","Billing","Notifications","API Keys"];

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const theme    = useAppSelector((s) => s.ui.theme);
  const [active, setActive] = useState("General");
  const [saved,  setSaved]  = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <>
      <Topbar title="Settings" subtitle="Manage your account and application settings." />
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-[180px_1fr] gap-5">

          {/* Sidebar menu */}
          <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-2 h-fit">
            {MENU.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className="w-full text-left text-sm px-3 py-2 rounded-lg mb-0.5 font-medium transition-colors"
                style={
                  active === item
                    ? { background: "rgba(108,99,255,0.15)", color: "#6C63FF" }
                    : { color: "#7B8196" }
                }
              >
                {item}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="space-y-4">
            {/* General */}
            <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{active} Settings</h3>

              {active === "General" && (
                <div className="space-y-4">
                  {[
                    { label:"Organization Name", value:"Nexus Corp",     type:"text" },
                    { label:"Admin Email",        value:"admin@nexus.io", type:"email" },
                    { label:"Timezone",           value:"UTC+5:30",       type:"text" },
                    { label:"Support URL",        value:"https://support.nexus.io", type:"url" },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="block text-xs font-semibold text-gray-500 dark:text-[#7B8196] uppercase tracking-wider mb-1.5">{f.label}</label>
                      <input
                        defaultValue={f.value}
                        type={f.type}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-[#E2E5EE] dark:border-[#252A36] rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-[#6C63FF] transition-colors"
                      />
                    </div>
                  ))}

                  {/* Dark mode toggle */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#E2E5EE] dark:border-[#252A36]">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">Dark Mode</p>
                      <p className="text-xs text-gray-500 dark:text-[#7B8196]">Toggle between dark and light theme</p>
                    </div>
                    <button
                      onClick={() => dispatch(toggleTheme())}
                      className="relative w-11 h-6 rounded-full transition-colors"
                      style={{ background: theme === "dark" ? "#6C63FF" : "#E2E5EE" }}
                    >
                      <div
                        className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                        style={{ left: theme === "dark" ? "calc(100% - 22px)" : "2px" }}
                      />
                    </button>
                  </div>
                </div>
              )}

              {active !== "General" && (
                <p className="text-sm text-gray-500 dark:text-[#7B8196]">
                  {active} settings will be available in a future update.
                </p>
              )}

              {active === "General" && (
                <button
                  onClick={handleSave}
                  className="mt-5 flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                  style={{ background: saved ? "#22C55E" : "#6C63FF", color: "#fff" }}
                >
                  <Save size={14} />
                  {saved ? "Saved!" : "Save Changes"}
                </button>
              )}
            </div>

            {/* API Keys */}
            <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">API Keys</h3>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-[#6C63FF] border border-[#6C63FF]/30 px-3 py-1.5 rounded-lg hover:bg-[#6C63FF]/10 transition-colors">
                  <Plus size={12} /> New Key
                </button>
              </div>

              <div className="divide-y divide-[#E2E5EE] dark:divide-[#252A36]/40">
                {[
                  { label:"Production Key", key:"nxa_prod_••••••••6f4a", active:true },
                  { label:"Staging Key",    key:"nxa_stg_••••••••2b91",  active:false },
                ].map((k, i) => (
                  <div key={i} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[rgba(108,99,255,0.15)] flex items-center justify-center">
                        <Key size={14} color="#6C63FF" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{k.label}</p>
                        <code className="text-xs text-gray-500 dark:text-[#7B8196] font-mono">{k.key}</code>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${k.active ? "bg-[#22C55E]" : "bg-[#FF6B6B]"}`} />
                        <span className="text-xs text-gray-500 dark:text-[#7B8196]">{k.active ? "Active" : "Inactive"}</span>
                      </div>
                      <button className="flex items-center gap-1 text-xs text-gray-500 dark:text-[#7B8196] border border-[#E2E5EE] dark:border-[#252A36] px-2.5 py-1 rounded-lg hover:border-[#6C63FF] hover:text-[#6C63FF] transition-colors">
                        <RefreshCw size={10} /> Regenerate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
