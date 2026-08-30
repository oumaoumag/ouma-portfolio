"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { T, SINGLETONS, SECTIONS } from "./_shared";

export default function AdminLayout({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [checked, setChecked] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const saved = sessionStorage.getItem("adminAuth");
    const savedPw = sessionStorage.getItem("adminPassword");
    if (saved === "true" && savedPw) {
      setAuthenticated(true);
      setPassword(savedPw);
    }
    setChecked(true);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    sessionStorage.setItem("adminAuth", "true");
    sessionStorage.setItem("adminPassword", password);
    setAuthenticated(true);
  };

  const logout = () => {
    sessionStorage.removeItem("adminAuth");
    sessionStorage.removeItem("adminPassword");
    setAuthenticated(false);
  };

  if (!checked) return null;

  if (!authenticated) {
    return (
      <div style={{ background: T.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 40, width: 360, textAlign: "center" }}>
          <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 32, color: T.bone, marginBottom: 8 }}>Ouma² CMS</h1>
          <p style={{ color: T.muted, fontSize: 13, marginBottom: 24 }}>Enter password to continue</p>
          <form onSubmit={handleLogin}>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"
              style={{ width: "100%", padding: "10px 14px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, color: T.bone, fontSize: 14, marginBottom: 16 }} />
            <button type="submit"
              style={{ width: "100%", padding: "10px 14px", background: T.ember, border: "none", borderRadius: 8, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              Enter
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const currentSection =
    SINGLETONS.find((s) => pathname === `/admin/${s.id}`) ||
    SECTIONS.find((s) => pathname === `/admin/collections/${s.id}`);

  const isSingleton = SINGLETONS.some((s) => pathname === `/admin/${s.id}`);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", display: "flex", fontFamily: "Outfit, sans-serif", color: T.bone }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", position: "fixed", top: 0, bottom: 0, left: 0, zIndex: 10 }}>
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${T.border}` }}>
          <h1 style={{ fontFamily: "Space Mono, monospace", fontSize: 16, letterSpacing: "0.05em" }}>CMS · Ouma²</h1>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          <div style={{ padding: "8px 16px 4px", fontSize: 10, color: T.muted, letterSpacing: "0.1em", fontFamily: "Space Mono, monospace" }}>CONTENT</div>
          {SINGLETONS.map((s) => {
            const active = pathname === `/admin/${s.id}`;
            return (
              <button key={s.id} onClick={() => router.push(`/admin/${s.id}`)}
                style={{ width: "100%", padding: "10px 16px", background: active ? `${s.accent}15` : "transparent", border: "none", borderLeft: active ? `3px solid ${s.accent}` : "3px solid transparent", color: active ? s.accent : T.muted, fontSize: 13, fontWeight: active ? 600 : 400, textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <span>{s.icon}</span><span>{s.label}</span>
              </button>
            );
          })}
          <div style={{ padding: "12px 16px 4px", fontSize: 10, color: T.muted, letterSpacing: "0.1em", fontFamily: "Space Mono, monospace" }}>COLLECTIONS</div>
          {SECTIONS.map((s) => {
            const active = pathname === `/admin/collections/${s.id}`;
            return (
              <button key={s.id} onClick={() => router.push(`/admin/collections/${s.id}`)}
                style={{ width: "100%", padding: "10px 16px", background: active ? `${s.accent}15` : "transparent", border: "none", borderLeft: active ? `3px solid ${s.accent}` : "3px solid transparent", color: active ? s.accent : T.muted, fontSize: 13, fontWeight: active ? 600 : 400, textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <span>{s.icon}</span><span>{s.label}</span>
              </button>
            );
          })}
        </div>
        <div style={{ padding: 16, borderTop: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 8 }}>
          <a href="/" target="_blank" style={{ color: T.teal, fontSize: 12, textDecoration: "none" }}>↗ View Live Site</a>
          <button onClick={logout} style={{ color: T.ember, fontSize: 12, background: "none", border: "none", textAlign: "left", cursor: "pointer" }}>Log Out</button>
        </div>
      </div>

      {/* Main */}
      <div style={{ marginLeft: 240, flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "24px 32px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700 }}>
            {currentSection ? `${currentSection.icon} ${currentSection.label}` : "CMS"}
          </h2>
        </div>
        <div style={{ padding: "24px 32px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
