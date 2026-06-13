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

const SECTIONS = [
  { id: "dev-projects", label: "Dev Projects", icon: "⌨️", accent: T.teal },
  { id: "web3-projects", label: "Web3 Projects", icon: "⛓️", accent: T.gold },
  { id: "writer-articles", label: "Writer / Articles", icon: "✍️", accent: T.bone },
  { id: "activist-campaigns", label: "Activist Campaigns", icon: "✊", accent: T.ember },
  { id: "founder-ventures", label: "Founder Ventures", icon: "🚀", accent: T.green },
  { id: "photographer-albums", label: "Photography Albums", icon: "📸", accent: T.goldHi },
  { id: "builder-projects", label: "Builder Projects", icon: "🏗️", accent: T.ember2 },
  { id: "communities", label: "Communities", icon: "🌍", accent: T.teal },
  { id: "posters", label: "Posters", icon: "🖼️", accent: T.ember },
  { id: "speaking-events", label: "Speaking & Events", icon: "🎤", accent: T.ember },
];

export default function AdminCMS() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [activeSection, setActiveSection] = useState("dev-projects");
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === "admin123") {
      setAuthenticated(true);
      sessionStorage.setItem("adminAuth", "true");
      sessionStorage.setItem("adminPassword", password);
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 500);
    }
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
    if (authenticated) {
      fetchItems();
    }
  }, [authenticated, activeSection]);

  const fetchItems = async () => {
    try {
      const res = await fetch(`/api/cms/${activeSection}`);
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    }
  };

  const handleSave = async (item) => {
    try {
      const url = item.id
        ? `/api/cms/${activeSection}/${item.id}`
        : `/api/cms/${activeSection}`;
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
      const res = await fetch(`/api/cms/${activeSection}/${id}`, {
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

  const currentSection = SECTIONS.find((s) => s.id === activeSection);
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
          <button
            onClick={() => {
              setEditingItem({});
              setShowEditor(true);
            }}
            style={{
              padding: "8px 16px",
              background: T.ember,
              border: "none",
              borderRadius: 6,
              color: "white",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            + Add New
          </button>
        </div>

        <div style={{ padding: "16px 32px" }}>
          <input
            type="text"
            placeholder="🔍 Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filteredItems.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: 12,
                  background: T.card,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                {item.coverImage && (
                  <img src={item.coverImage} alt="" style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 4 }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.bone }}>{item.title || item.name}</div>
                  <div style={{ fontSize: 11, color: T.muted }}>{item.year || ""}</div>
                </div>
                <button
                  onClick={() => {
                    setEditingItem(item);
                    setShowEditor(true);
                  }}
                  style={{ background: "none", border: "none", color: T.teal, cursor: "pointer", fontSize: 18 }}
                >
                  ✎
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 18 }}
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </div>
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

function ItemEditor({ item, section, onSave, onCancel, password }) {
  const [formData, setFormData] = useState(item);
  const [uploading, setUploading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleMultipleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const formDataToUpload = new FormData();
    
    files.forEach(file => {
      formDataToUpload.append("file", file);
    });
    formDataToUpload.append("section", section);

    try {
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        headers: { "x-admin-password": password },
        body: formDataToUpload,
      });
      const data = await res.json();
      if (res.ok && data.paths) {
        const existingImages = Array.isArray(formData.coverImage) ? formData.coverImage : (formData.coverImage ? [formData.coverImage] : []);
        handleChange("coverImage", [...existingImages, ...data.paths]);
      }
    } catch (error) {
      alert("Upload failed");
    }
    setUploading(false);
    setSelectedFiles([]);
  };

  return (
    <>
      <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700 }}>
          {formData.id ? "Edit Item" : "New Item"}
        </h3>
        <button onClick={onCancel} style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 20 }}>
          ✕
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6 }}>Title</label>
            <input
              type="text"
              value={formData.title || ""}
              onChange={(e) => handleChange("title", e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                background: T.card,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                color: T.bone,
                fontSize: 14,
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6 }}>Description</label>
            <textarea
              value={formData.description || ""}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={4}
              style={{
                width: "100%",
                padding: "10px 12px",
                background: T.card,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                color: T.bone,
                fontSize: 14,
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6 }}>Cover Image(s)</label>
            {formData.coverImage && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {Array.isArray(formData.coverImage) ? (
                  formData.coverImage.map((img, idx) => (
                    <img 
                      key={idx} 
                      src={img} 
                      alt="" 
                      style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4 }} 
                    />
                  ))
                ) : (
                  <img src={formData.coverImage} alt="" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4 }} />
                )}
              </div>
            )}
            <input
              type="file"
              multiple
              onChange={handleMultipleImageUpload}
              disabled={uploading}
              accept="image/*"
              style={{ fontSize: 12, color: T.bone }}
            />
            <input
              type="text"
              placeholder="Or paste URL(s) - comma separated"
              value={Array.isArray(formData.coverImage) ? formData.coverImage.join(", ") : (formData.coverImage || "")}
              onChange={(e) => handleChange("coverImage", e.target.value.split(",").map(s => s.trim()))}
              style={{
                width: "100%",
                padding: "8px 12px",
                background: T.card,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                color: T.bone,
                fontSize: 12,
                marginTop: 8,
              }}
            />
            <p style={{ fontSize: 10, color: T.muted, marginTop: 4 }}>
              {Array.isArray(formData.coverImage) ? `${formData.coverImage.length} image(s) selected` : "Select multiple images or paste URLs"}
            </p>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6 }}>Year</label>
            <input
              type="text"
              value={formData.year || ""}
              onChange={(e) => handleChange("year", e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                background: T.card,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                color: T.bone,
                fontSize: 14,
              }}
            />
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 12 }}>
        <button
          onClick={() => onSave(formData)}
          style={{
            flex: 1,
            padding: "10px 16px",
            background: T.green,
            border: "none",
            borderRadius: 6,
            color: "white",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Save Changes
        </button>
        <button
          onClick={onCancel}
          style={{
            padding: "10px 16px",
            background: T.card,
            border: `1px solid ${T.border}`,
            borderRadius: 6,
            color: T.muted,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </>
  );
}
