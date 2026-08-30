"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const T = {
  bg: "#0A0D08",
  surface: "#111610",
  card: "#181E13",
  border: "#2A3320",
  gold: "#D4A017",
  goldHi: "#F5C842",
  ember: "#E8521A",
  ember2: "#FF8C42",
  teal: "#0ABFA3",
  green: "#00BD59",
  bone: "#EDE7D9",
  muted: "#8A9E7A",
};

const SINGLETONS = [
  { id: "homepage", label: "Homepage", icon: "🏠", accent: T.gold },
  { id: "about", label: "About", icon: "👤", accent: T.teal },
];

const SECTIONS = [
  { id: "projects", label: "Projects & Events", icon: "🗂️", accent: T.teal },
  { id: "articles", label: "Articles", icon: "📝", accent: T.gold },
  { id: "skills", label: "Skills", icon: "⚡", accent: T.ember },
];

export default function AdminCMS() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [activeSection, setActiveSection] = useState("homepage");
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);
  const [singletonData, setSingletonData] = useState(null);
  const [singletonSaving, setSingletonSaving] = useState(false);

  const isSingleton = SINGLETONS.some((s) => s.id === activeSection);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    // Store the password and attempt auth — the API will validate it server-side
    setAuthenticated(true);
    sessionStorage.setItem("adminAuth", "true");
    sessionStorage.setItem("adminPassword", password);
  };

  useEffect(() => {
    const savedAuth = sessionStorage.getItem("adminAuth");
    const savedPassword = sessionStorage.getItem("adminPassword");
    
    if (savedAuth === "true" && savedPassword) {
      setAuthenticated(true);
      setPassword(savedPassword);
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    if (isSingleton) {
      fetchSingleton();
    } else {
      fetchItems();
    }
  }, [authenticated, activeSection]);

  const fetchSingleton = async () => {
    setSingletonData(null);
    try {
      const res = await fetch(`/api/cms/content/${activeSection}`);
      const data = await res.json();
      setSingletonData(data);
    } catch (error) {
      console.error("Failed to fetch singleton:", error);
    }
  };

  const saveSingleton = async (data) => {
    setSingletonSaving(true);
    try {
      const res = await fetch(`/api/cms/content/${activeSection}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSingletonData(data);
        showToast("Saved ✓", "success");
      } else {
        showToast("Save failed", "error");
      }
    } catch {
      showToast("Save failed", "error");
    }
    setSingletonSaving(false);
  };

  const fetchItems = async () => {
    try {
      const res = await fetch(`/api/cms/content/${activeSection}`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    }
  };

  const handleSave = async (item) => {
    try {
      const url = item.id
        ? `/api/cms/content/${activeSection}/${item.id}`
        : `/api/cms/content/${activeSection}`;
      const method = item.id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify(item),
      });

      if (res.ok) {
        showToast("Saved ✓", "success");
        fetchItems();
        setShowEditor(false);
        setEditingItem(null);
      } else {
        const errorData = await res.json();
        showToast(errorData.error || "Save failed — try again", "error");
      }
    } catch (error) {
      showToast("Save failed — try again", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this item?")) return;

    try {
      const res = await fetch(`/api/cms/content/${activeSection}/${id}`, {
        method: "DELETE",
        headers: { "x-admin-password": password },
      });

      if (res.ok) {
        showToast("Deleted", "success");
        fetchItems();
      }
    } catch (error) {
      showToast("Delete failed", "error");
    }
  };

  if (!authenticated) {
    return (
      <div style={{ background: T.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, x: passwordError ? [-10, 10, -10, 10, 0] : 0 }}
          style={{
            background: T.card,
            border: `1px solid ${passwordError ? "#ef4444" : T.border}`,
            borderRadius: 12,
            padding: 40,
            width: 360,
            textAlign: "center",
          }}
        >
          <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 32, color: T.bone, marginBottom: 8 }}>Ouma² CMS</h1>
          <p style={{ color: T.muted, fontSize: 13, marginBottom: 24 }}>Enter password to continue</p>
          <form onSubmit={handlePasswordSubmit}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{
                width: "100%",
                padding: "10px 14px",
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 8,
                color: T.bone,
                fontSize: 14,
                marginBottom: 16,
              }}
            />
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px 14px",
                background: T.ember,
                border: "none",
                borderRadius: 8,
                color: "white",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Enter
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const currentSection =
    SINGLETONS.find((s) => s.id === activeSection) ||
    SECTIONS.find((s) => s.id === activeSection);
  const filteredItems = items.filter((item) =>
    JSON.stringify(item).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ background: T.bg, minHeight: "100vh", display: "flex", fontFamily: "Outfit, sans-serif", color: T.bone }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${T.border}` }}>
          <h1 style={{ fontFamily: "Space Mono, monospace", fontSize: 16, letterSpacing: "0.05em" }}>CMS · Ouma²</h1>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          <div style={{ padding: "8px 16px 4px", fontSize: 10, color: T.muted, letterSpacing: "0.1em", fontFamily: "Space Mono, monospace" }}>CONTENT</div>
          {SINGLETONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              style={{
                width: "100%",
                padding: "10px 16px",
                background: activeSection === section.id ? `${section.accent}15` : "transparent",
                border: "none",
                borderLeft: activeSection === section.id ? `3px solid ${section.accent}` : "3px solid transparent",
                color: activeSection === section.id ? section.accent : T.muted,
                fontSize: 13,
                fontWeight: activeSection === section.id ? 600 : 400,
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{section.icon}</span>
              <span>{section.label}</span>
            </button>
          ))}
          <div style={{ padding: "12px 16px 4px", fontSize: 10, color: T.muted, letterSpacing: "0.1em", fontFamily: "Space Mono, monospace" }}>COLLECTIONS</div>
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              style={{
                width: "100%",
                padding: "10px 16px",
                background: activeSection === section.id ? `${section.accent}15` : "transparent",
                border: "none",
                borderLeft: activeSection === section.id ? `3px solid ${section.accent}` : "3px solid transparent",
                color: activeSection === section.id ? section.accent : T.muted,
                fontSize: 13,
                fontWeight: activeSection === section.id ? 600 : 400,
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{section.icon}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </div>
        <div style={{ padding: 16, borderTop: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 8 }}>
          <a href="/" target="_blank" style={{ color: T.teal, fontSize: 12, textDecoration: "none" }}>
            ↗ View Live Site
          </a>
          <button
            onClick={() => {
              sessionStorage.removeItem("adminAuth");
              setAuthenticated(false);
            }}
            style={{ color: T.ember, fontSize: 12, background: "none", border: "none", textAlign: "left", cursor: "pointer" }}
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "24px 32px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700 }}>
            {currentSection?.icon} {currentSection?.label}
          </h2>
          {!isSingleton && (
            <button
              onClick={() => { setEditingItem({}); setShowEditor(true); }}
              style={{ padding: "8px 16px", background: T.ember, border: "none", borderRadius: 6, color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
            >
              + Add New
            </button>
          )}
        </div>

        {isSingleton ? (
          <div style={{ padding: "24px 32px" }}>
            {!singletonData ? (
              <p style={{ color: T.muted, fontSize: 13 }}>Loading...</p>
            ) : activeSection === "homepage" && singletonData.hero ? (
              <HomepageEditor data={singletonData} onSave={saveSingleton} saving={singletonSaving} />
            ) : activeSection === "about" && singletonData.section ? (
              <AboutEditor data={singletonData} onSave={saveSingleton} saving={singletonSaving} />
            ) : !singletonData.hero && !singletonData.section ? (
              <p style={{ color: T.muted, fontSize: 13 }}>Loading...</p>
            ) : null}
          </div>
        ) : (
          <div style={{ padding: "16px 32px" }}>
            <input
              type="text"
              placeholder="🔍 Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: "100%", padding: "10px 14px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, color: T.bone, fontSize: 14, marginBottom: 16 }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  style={{ padding: 12, background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, display: "flex", alignItems: "center", gap: 12 }}
                >
                  {item.coverImage && (
                    <img src={Array.isArray(item.coverImage) ? item.coverImage[0] : item.coverImage} alt="" style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 4 }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.bone }}>{item.title || item.name}</div>
                    <div style={{ fontSize: 11, color: T.muted }}>
                      {item.category ? <span style={{ color: item.category === "Community" ? T.ember : item.category === "Photography" ? T.teal : T.gold }}>{item.category}</span> : null}
                      {item.year ? ` · ${item.year}` : ""}
                      {item.skills ? ` · ${item.skills.length} skills` : ""}
                      {item.published === false ? <span style={{ color: T.ember, marginLeft: 6 }}>draft</span> : null}
                    </div>
                  </div>
                  <button onClick={() => { setEditingItem(item); setShowEditor(true); }} style={{ background: "none", border: "none", color: T.teal, cursor: "pointer", fontSize: 18 }}>✎</button>
                  <button onClick={() => handleDelete(item.id)} style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 18 }}>🗑</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Editor Drawer */}
      <AnimatePresence>
        {showEditor && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEditor(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                zIndex: 50,
              }}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              style={{
                position: "fixed",
                right: 0,
                top: 0,
                bottom: 0,
                width: 480,
                background: T.surface,
                borderLeft: `1px solid ${T.border}`,
                zIndex: 51,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <ItemEditor
                item={editingItem}
                section={activeSection}
                onSave={handleSave}
                onCancel={() => {
                  setShowEditor(false);
                  setEditingItem(null);
                }}
                password={password}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            style={{
              position: "fixed",
              bottom: 24,
              right: 24,
              padding: "12px 20px",
              background: toast.type === "success" ? T.green : "#ef4444",
              borderRadius: 8,
              color: "white",
              fontSize: 14,
              fontWeight: 600,
              zIndex: 100,
            }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HomepageEditor({ data, onSave, saving }) {
  const [form, setForm] = useState(() => JSON.parse(JSON.stringify(data)));

  useEffect(() => {
    setForm(JSON.parse(JSON.stringify(data)));
  }, [data]);

  const set = (path, value) => {
    const keys = path.split(".");
    setForm((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const field = (label, path, multiline = false) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 11, color: T.muted, marginBottom: 6, fontFamily: "Space Mono, monospace", letterSpacing: "0.05em" }}>{label}</label>
      {multiline ? (
        <textarea
          value={path.split(".").reduce((o, k) => o?.[k], form) ?? ""}
          onChange={(e) => set(path, e.target.value)}
          rows={3}
          style={{ width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13, resize: "vertical", fontFamily: "inherit" }}
        />
      ) : (
        <input
          type="text"
          value={path.split(".").reduce((o, k) => o?.[k], form) ?? ""}
          onChange={(e) => set(path, e.target.value)}
          style={{ width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }}
        />
      )}
    </div>
  );

  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>HERO</p>
        {field("Eyebrow", "hero.eyebrow")}
        {field("Name", "hero.name")}
        {field("Title", "hero.title")}
        {field("Description", "hero.description", true)}
        {field("Primary CTA Label", "hero.primaryCta.label")}
        {field("Primary CTA Link", "hero.primaryCta.href")}
        {field("Secondary CTA Label", "hero.secondaryCta.label")}
        {field("Secondary CTA Link", "hero.secondaryCta.href")}
        {field("Hero Image Path", "hero.image")}
      </div>

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>ROLES (TypeAnimation)</p>
        <textarea
          value={(form.hero?.roles ?? []).join(", ")}
          onChange={(e) => set("hero.roles", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
          rows={3}
          style={{ width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13, resize: "vertical" }}
        />
        <p style={{ fontSize: 10, color: T.muted, marginTop: 4 }}>Comma-separated — each becomes a rotating role</p>
      </div>

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>IDENTITY TAGS</p>
        <textarea
          value={(form.hero?.identityTags ?? []).join(", ")}
          onChange={(e) => set("hero.identityTags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
          rows={2}
          style={{ width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13, resize: "vertical" }}
        />
        <p style={{ fontSize: 10, color: T.muted, marginTop: 4 }}>Comma-separated</p>
      </div>

      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>STATS</p>
        {(form.stats ?? []).map((stat, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 8 }}>
            <input
              type="text"
              value={stat.value}
              onChange={(e) => {
                const next = [...form.stats];
                next[i] = { ...next[i], value: e.target.value };
                setForm((p) => ({ ...p, stats: next }));
              }}
              placeholder="Value"
              style={{ width: 80, padding: "8px 10px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }}
            />
            <input
              type="text"
              value={stat.label}
              onChange={(e) => {
                const next = [...form.stats];
                next[i] = { ...next[i], label: e.target.value };
                setForm((p) => ({ ...p, stats: next }));
              }}
              placeholder="Label"
              style={{ flex: 1, padding: "8px 10px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }}
            />
          </div>
        ))}
      </div>

      <button
        onClick={() => onSave(form)}
        disabled={saving}
        style={{ padding: "12px 32px", background: T.green, border: "none", borderRadius: 6, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", opacity: saving ? 0.6 : 1 }}
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}

function AboutEditor({ data, onSave, saving }) {
  const [form, setForm] = useState(() => JSON.parse(JSON.stringify(data)));

  useEffect(() => {
    setForm(JSON.parse(JSON.stringify(data)));
  }, [data]);

  const set = (path, value) => {
    const keys = path.split(".");
    setForm((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const field = (label, path, multiline = false) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 11, color: T.muted, marginBottom: 6, fontFamily: "Space Mono, monospace", letterSpacing: "0.05em" }}>{label}</label>
      {multiline ? (
        <textarea
          value={path.split(".").reduce((o, k) => o?.[k], form) ?? ""}
          onChange={(e) => set(path, e.target.value)}
          rows={4}
          style={{ width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13, resize: "vertical", fontFamily: "inherit" }}
        />
      ) : (
        <input
          type="text"
          value={path.split(".").reduce((o, k) => o?.[k], form) ?? ""}
          onChange={(e) => set(path, e.target.value)}
          style={{ width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }}
        />
      )}
    </div>
  );

  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>SECTION</p>
        {field("Eyebrow", "section.eyebrow")}
        {field("Title", "section.title")}
      </div>

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>CONTENT</p>
        {field("Introduction", "introduction", true)}
        {field("Philosophy", "philosophy", true)}
        {field("CV Path", "cv")}
      </div>

      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>STATS</p>
        {(form.stats ?? []).map((stat, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 8 }}>
            <input type="text" value={stat.value} onChange={(e) => { const next = [...form.stats]; next[i] = { ...next[i], value: e.target.value }; setForm((p) => ({ ...p, stats: next })); }} placeholder="Value" style={{ width: 80, padding: "8px 10px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }} />
            <input type="text" value={stat.label} onChange={(e) => { const next = [...form.stats]; next[i] = { ...next[i], label: e.target.value }; setForm((p) => ({ ...p, stats: next })); }} placeholder="Label" style={{ flex: 1, padding: "8px 10px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }} />
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>EXPERTISE</p>
        {(form.expertise ?? []).map((item, i) => (
          <div key={i} style={{ marginBottom: 10, padding: 12, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <input value={item.title} onChange={(e) => { const next = [...form.expertise]; next[i] = { ...next[i], title: e.target.value }; setForm((p) => ({ ...p, expertise: next })); }} placeholder="Title" style={{ flex: 1, padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.bone, fontSize: 13 }} />
              <button onClick={() => setForm((p) => ({ ...p, expertise: p.expertise.filter((_, j) => j !== i) }))} style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <textarea value={item.desc} onChange={(e) => { const next = [...form.expertise]; next[i] = { ...next[i], desc: e.target.value }; setForm((p) => ({ ...p, expertise: next })); }} rows={2} placeholder="Description" style={{ width: "100%", padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.bone, fontSize: 12, resize: "vertical" }} />
          </div>
        ))}
        <button onClick={() => setForm((p) => ({ ...p, expertise: [...(p.expertise ?? []), { title: "", desc: "" }] }))} style={{ padding: "6px 12px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, color: T.teal, fontSize: 12, cursor: "pointer" }}>+ Add Expertise</button>
      </div>

      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>CAPABILITIES</p>
        {Object.entries(form.capabilities ?? {}).map(([group, skills], gi) => (
          <div key={gi} style={{ marginBottom: 10, padding: 12, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <input value={group} onChange={(e) => { const entries = Object.entries(form.capabilities); entries[gi][0] = e.target.value; setForm((p) => ({ ...p, capabilities: Object.fromEntries(entries) })); }} style={{ flex: 1, padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.gold, fontSize: 13, fontWeight: 600 }} />
              <button onClick={() => { const next = { ...form.capabilities }; delete next[group]; setForm((p) => ({ ...p, capabilities: next })); }} style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <input value={skills.join(", ")} onChange={(e) => { const entries = Object.entries(form.capabilities); entries[gi][1] = e.target.value.split(",").map((s) => s.trim()).filter(Boolean); setForm((p) => ({ ...p, capabilities: Object.fromEntries(entries) })); }} placeholder="Comma-separated skills" style={{ width: "100%", padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.bone, fontSize: 12 }} />
          </div>
        ))}
        <button onClick={() => setForm((p) => ({ ...p, capabilities: { ...(p.capabilities ?? {}), "New Group": [] } }))} style={{ padding: "6px 12px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, color: T.teal, fontSize: 12, cursor: "pointer" }}>+ Add Group</button>
      </div>

      <button onClick={() => onSave(form)} disabled={saving} style={{ padding: "12px 32px", background: T.green, border: "none", borderRadius: 6, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}

const MEDIA_CATEGORIES = ["Photography", "Film", "Art Direction"];

const INPUT = { width: "100%", padding: "10px 12px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 };
const LABEL = { display: "block", fontSize: 11, color: T.muted, marginBottom: 6, fontFamily: "Space Mono, monospace", letterSpacing: "0.05em" };

function Field({ label, children }) {
  return <div style={{ marginBottom: 14 }}><label style={LABEL}>{label}</label>{children}</div>;
}

function ItemEditor({ item, section, onSave, onCancel, password }) {
  const defaults = {
    projects: { title: "", slug: "", category: "Technology", year: new Date().getFullYear().toString(), role: "", description: "", featured: false, published: true, coverImage: [], tags: [], githubUrl: "", liveUrl: "", location: "", date: "", topic: "", mediaType: "album", displayMode: "slideshow", videoUrl: "" },
    articles: { title: "", description: "", tags: [], date: "", url: "", readTime: "", element: "fire", published: true, featured: false },
    skills: { title: "", skills: [] },
  };
  const [form, setForm] = useState({ ...(defaults[section] || {}), ...item });
  const [uploading, setUploading] = useState(false);
  const [mediaTab, setMediaTab] = useState("info");

  const set = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const uploadImages = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    const fd = new FormData();
    files.forEach((f) => fd.append("file", f));
    fd.append("section", section);
    try {
      const res = await fetch("/api/cms/upload", { method: "POST", headers: { "x-admin-password": password }, body: fd });
      const data = await res.json();
      if (res.ok && data.paths) set("coverImage", [...(form.coverImage || []), ...data.paths]);
      else alert("Upload failed: " + (data.error || "unknown error"));
    } catch { alert("Upload failed"); }
    setUploading(false);
  };

  const removeImage = (idx) => set("coverImage", form.coverImage.filter((_, i) => i !== idx));

  const autoSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <>
      <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700 }}>{form.id ? "Edit" : "New"} {section === "projects" ? (form.category || "Item") : section.slice(0, -1)}</h3>
        <button onClick={onCancel} style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 20 }}>✕</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>

        {/* ── PROJECTS ── */}
        {section === "projects" && (() => {
          const isMedia = MEDIA_CATEGORIES.includes(form.category);
          return (
            <>
              {/* Category always visible */}
              <Field label="CATEGORY">
                <select value={form.category} onChange={(e) => { set("category", e.target.value); setMediaTab("info"); }} style={INPUT}>
                  <option>Technology</option>
                  <option>Photography</option>
                  <option>Film</option>
                  <option>Art Direction</option>
                  <option>Community</option>
                </select>
              </Field>

              {/* Tab bar for media categories */}
              {isMedia && (
                <div style={{ display: "flex", gap: 0, marginBottom: 20, borderBottom: `1px solid ${T.border}` }}>
                  {["info", "media"].map((tab) => (
                    <button key={tab} onClick={() => setMediaTab(tab)} style={{ padding: "8px 20px", background: "none", border: "none", borderBottom: mediaTab === tab ? `2px solid ${T.gold}` : "2px solid transparent", color: mediaTab === tab ? T.gold : T.muted, fontSize: 12, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", cursor: "pointer", textTransform: "uppercase" }}>
                      {tab === "info" ? "📋 Info" : "🖼 Media"}
                    </button>
                  ))}
                </div>
              )}

              {/* INFO tab (always shown for non-media; shown when tab=info for media) */}
              {(!isMedia || mediaTab === "info") && (
                <>
                  <Field label="TITLE">
                    <input style={INPUT} value={form.title} onChange={(e) => { set("title", e.target.value); if (!form.id) set("slug", autoSlug(e.target.value)); }} />
                  </Field>
                  <Field label="SLUG">
                    <input style={INPUT} value={form.slug} onChange={(e) => set("slug", e.target.value)} />
                  </Field>
                  <Field label="ROLE">
                    <input style={INPUT} value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Photographer · Director" />
                  </Field>
                  <Field label="DESCRIPTION">
                    <textarea style={{ ...INPUT, resize: "vertical" }} rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} />
                  </Field>
                  {form.category === "Community" && (
                    <>
                      <Field label="TOPIC"><input style={INPUT} value={form.topic || ""} onChange={(e) => set("topic", e.target.value)} /></Field>
                      <Field label="DATE"><input style={INPUT} type="date" value={form.date || ""} onChange={(e) => set("date", e.target.value)} /></Field>
                      <Field label="LOCATION"><input style={INPUT} value={form.location || ""} onChange={(e) => set("location", e.target.value)} placeholder="e.g. Nairobi, Kenya" /></Field>
                    </>
                  )}
                  {form.category === "Technology" && (
                    <>
                      <Field label="GITHUB URL"><input style={INPUT} value={form.githubUrl || ""} onChange={(e) => set("githubUrl", e.target.value)} placeholder="https://github.com/..." /></Field>
                      <Field label="LIVE URL"><input style={INPUT} value={form.liveUrl || ""} onChange={(e) => set("liveUrl", e.target.value)} placeholder="https://..." /></Field>
                    </>
                  )}
                  <Field label="YEAR"><input style={INPUT} value={form.year} onChange={(e) => set("year", e.target.value)} /></Field>
                  <Field label="TAGS (comma-separated)">
                    <input style={INPUT} value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags} onChange={(e) => set("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
                  </Field>
                  {/* Cover image for non-media categories */}
                  {!isMedia && (
                    <Field label="COVER IMAGE">
                      {form.coverImage?.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                          {form.coverImage.map((img, i) => (
                            <div key={i} style={{ position: "relative" }}>
                              <img src={img} alt="" style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 4 }} />
                              <button onClick={() => removeImage(i)} style={{ position: "absolute", top: -4, right: -4, background: T.ember, border: "none", borderRadius: "50%", width: 18, height: 18, color: "white", fontSize: 10, cursor: "pointer" }}>✕</button>
                            </div>
                          ))}
                        </div>
                      )}
                      <input type="file" multiple accept="image/*" disabled={uploading} onChange={uploadImages} style={{ fontSize: 12, color: T.bone }} />
                      {uploading && <p style={{ fontSize: 11, color: T.teal, marginTop: 4 }}>Uploading...</p>}
                    </Field>
                  )}
                  <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: T.bone, cursor: "pointer" }}>
                      <input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} /> Published
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: T.bone, cursor: "pointer" }}>
                      <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured
                    </label>
                  </div>
                </>
              )}

              {/* MEDIA tab — Photography, Film, Art Direction */}
              {isMedia && mediaTab === "media" && (
                <>
                  {/* Media type */}
                  <Field label="MEDIA TYPE">
                    <div style={{ display: "flex", gap: 8 }}>
                      {(form.category === "Film" ? ["video", "album"] : ["album", "single"]).map((mt) => (
                        <button key={mt} onClick={() => set("mediaType", mt)} style={{ padding: "8px 16px", borderRadius: 6, border: `1px solid ${form.mediaType === mt ? T.gold : T.border}`, background: form.mediaType === mt ? `${T.gold}20` : T.card, color: form.mediaType === mt ? T.gold : T.muted, fontSize: 12, cursor: "pointer", fontFamily: "Space Mono, monospace" }}>
                          {mt === "video" ? "🎬 Video" : mt === "album" ? "🖼 Album" : "📷 Single"}
                        </button>
                      ))}
                    </div>
                  </Field>

                  {/* Video URL — Film or video type */}
                  {(form.category === "Film" || form.mediaType === "video") && (
                    <Field label="VIDEO URL (YouTube / Vimeo embed)">
                      <input style={INPUT} value={form.videoUrl || ""} onChange={(e) => set("videoUrl", e.target.value)} placeholder="https://www.youtube.com/embed/..." />
                      {form.videoUrl && (
                        <div style={{ marginTop: 8, borderRadius: 6, overflow: "hidden", aspectRatio: "16/9" }}>
                          <iframe src={form.videoUrl} style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen />
                        </div>
                      )}
                    </Field>
                  )}

                  {/* Album / single image uploader */}
                  {form.mediaType !== "video" && (
                    <Field label={form.mediaType === "album" ? `ALBUM PHOTOS (${form.coverImage?.length || 0} uploaded)` : "PHOTO"}>
                      <input type="file" multiple={form.mediaType === "album"} accept="image/*" disabled={uploading} onChange={uploadImages} style={{ fontSize: 12, color: T.bone, marginBottom: 8 }} />
                      {uploading && <p style={{ fontSize: 11, color: T.teal, marginBottom: 8 }}>Uploading...</p>}
                      {form.coverImage?.length > 0 && (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                          {form.coverImage.map((img, i) => (
                            <div key={i} style={{ position: "relative", aspectRatio: "1", borderRadius: 6, overflow: "hidden", border: i === 0 ? `2px solid ${T.gold}` : `1px solid ${T.border}` }}>
                              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", opacity: 0, transition: "opacity 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                              >
                                {i > 0 && <button onClick={() => { const a = [...form.coverImage]; [a[i-1], a[i]] = [a[i], a[i-1]]; set("coverImage", a); }} style={{ background: T.surface, border: "none", borderRadius: 4, color: T.bone, padding: "2px 6px", cursor: "pointer", fontSize: 12 }}>←</button>}
                                {i < form.coverImage.length - 1 && <button onClick={() => { const a = [...form.coverImage]; [a[i], a[i+1]] = [a[i+1], a[i]]; set("coverImage", a); }} style={{ background: T.surface, border: "none", borderRadius: 4, color: T.bone, padding: "2px 6px", cursor: "pointer", fontSize: 12 }}>→</button>}
                                <button onClick={() => removeImage(i)} style={{ background: T.ember, border: "none", borderRadius: 4, color: "white", padding: "2px 6px", cursor: "pointer", fontSize: 12 }}>✕</button>
                              </div>
                              {i === 0 && <div style={{ position: "absolute", bottom: 2, left: 2, background: T.gold, color: "#000", fontSize: 9, padding: "1px 5px", borderRadius: 3, fontFamily: "Space Mono" }}>COVER</div>}
                            </div>
                          ))}
                        </div>
                      )}
                      <p style={{ fontSize: 10, color: T.muted, marginTop: 6 }}>First image = cover. Hover to reorder or remove.</p>
                    </Field>
                  )}

                  {/* Display mode */}
                  {form.mediaType === "album" && (
                    <Field label="DISPLAY MODE">
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {["slideshow", "grid", "filmstrip"].map((dm) => (
                          <button key={dm} onClick={() => set("displayMode", dm)} style={{ padding: "8px 14px", borderRadius: 6, border: `1px solid ${form.displayMode === dm ? T.teal : T.border}`, background: form.displayMode === dm ? `${T.teal}20` : T.card, color: form.displayMode === dm ? T.teal : T.muted, fontSize: 12, cursor: "pointer", fontFamily: "Space Mono, monospace" }}>
                            {dm === "slideshow" ? "▶ Slideshow" : dm === "grid" ? "⊞ Grid" : "⊟ Filmstrip"}
                          </button>
                        ))}
                      </div>
                      <p style={{ fontSize: 10, color: T.muted, marginTop: 6 }}>Controls how the album opens in the viewer</p>
                    </Field>
                  )}
                </>
              )}
            </>
          );
        })()}

        {/* ── ARTICLES ── */}
        {section === "articles" && (
          <>
            <Field label="TITLE"><input style={INPUT} value={form.title} onChange={(e) => set("title", e.target.value)} /></Field>
            <Field label="DESCRIPTION"><textarea style={{ ...INPUT, resize: "vertical" }} rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} /></Field>
            <Field label="URL"><input style={INPUT} value={form.url} onChange={(e) => set("url", e.target.value)} placeholder="https://dev.to/..." /></Field>
            <Field label="DATE"><input style={INPUT} type="date" value={form.date} onChange={(e) => set("date", e.target.value)} /></Field>
            <Field label="READ TIME"><input style={INPUT} value={form.readTime} onChange={(e) => set("readTime", e.target.value)} placeholder="5 min read" /></Field>
            <Field label="ELEMENT">
              <select value={form.element} onChange={(e) => set("element", e.target.value)} style={INPUT}>
                {["fire", "earth", "water", "air"].map((el) => <option key={el}>{el}</option>)}
              </select>
            </Field>
            <Field label="TAGS (comma-separated)"><input style={INPUT} value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags} onChange={(e) => set("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} /></Field>
            <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: T.bone, cursor: "pointer" }}>
                <input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} /> Published
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: T.bone, cursor: "pointer" }}>
                <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured
              </label>
            </div>
          </>
        )}

        {/* ── SKILLS ── */}
        {section === "skills" && (
          <>
            <Field label="CATEGORY TITLE"><input style={INPUT} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Frontend" /></Field>
            <Field label="SKILLS">
              {(form.skills || []).map((skill, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "center" }}>
                  <input style={{ ...INPUT, flex: 1 }} value={skill.name} onChange={(e) => { const s = [...form.skills]; s[i] = { ...s[i], name: e.target.value }; set("skills", s); }} placeholder="Skill name" />
                  <input style={{ ...INPUT, width: 70 }} type="number" min={0} max={100} value={skill.level} onChange={(e) => { const s = [...form.skills]; s[i] = { ...s[i], level: parseInt(e.target.value) || 0 }; set("skills", s); }} placeholder="%" />
                  <button onClick={() => set("skills", form.skills.filter((_, j) => j !== i))} style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 16 }}>✕</button>
                </div>
              ))}
              <button onClick={() => set("skills", [...(form.skills || []), { name: "", level: 80 }])} style={{ marginTop: 4, padding: "6px 12px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, color: T.teal, fontSize: 12, cursor: "pointer" }}>+ Add Skill</button>
            </Field>
          </>
        )}

      </div>

      <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 12 }}>
        <button onClick={() => onSave(form)} style={{ flex: 1, padding: "10px 16px", background: T.green, border: "none", borderRadius: 6, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Save</button>
        <button onClick={onCancel} style={{ padding: "10px 16px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.muted, fontSize: 14, cursor: "pointer" }}>Cancel</button>
      </div>
    </>
  );
}
