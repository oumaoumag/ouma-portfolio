"use client";
import { useState, useEffect } from "react";
import { T, INPUT } from "../_shared";

const LABEL = { display: "block", fontSize: 11, color: T.muted, marginBottom: 6, fontFamily: "Space Mono, monospace", letterSpacing: "0.05em" };

function Field({ label, children }) {
  return <div style={{ marginBottom: 16 }}><label style={LABEL}>{label}</label>{children}</div>;
}

function TextField({ label, path, form, set, multiline, rows = 3 }) {
  const value = path.split(".").reduce((o, k) => o?.[k], form) ?? "";
  return (
    <Field label={label}>
      {multiline
        ? <textarea value={value} onChange={(e) => set(path, e.target.value)} rows={rows} style={{ ...INPUT, resize: "vertical", fontFamily: "inherit" }} />
        : <input type="text" value={value} onChange={(e) => set(path, e.target.value)} style={INPUT} />}
    </Field>
  );
}

export default function AboutPage() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const password = typeof window !== "undefined" ? sessionStorage.getItem("adminPassword") : "";

  useEffect(() => {
    fetch("/api/cms/content/about").then((r) => r.json()).then(setForm);
  }, []);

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

  const save = async () => {
    setSaving(true);
    const res = await fetch("/api/cms/content/about", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setToast(res.ok ? "Saved ✓" : "Save failed");
    setTimeout(() => setToast(null), 2000);
  };

  if (!form?.section) return <p style={{ color: T.muted, fontSize: 13 }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 640 }}>
      {toast && (
        <div style={{ marginBottom: 16, padding: "10px 16px", background: toast === "Saved ✓" ? T.green : "#ef4444", borderRadius: 6, color: "white", fontSize: 13 }}>
          {toast}
        </div>
      )}

      <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>SECTION</p>
      <TextField label="Eyebrow" path="section.eyebrow" form={form} set={set} />
      <TextField label="Title" path="section.title" form={form} set={set} />

      <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16, marginTop: 24 }}>CONTENT</p>
      <TextField label="Introduction" path="introduction" form={form} set={set} multiline rows={4} />
      <TextField label="Philosophy" path="philosophy" form={form} set={set} multiline rows={4} />
      <TextField label="CV Path" path="cv" form={form} set={set} />

      <div style={{ marginBottom: 32, marginTop: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>STATS</p>
        {(form.stats ?? []).map((stat, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 8 }}>
            <input type="text" value={stat.value} placeholder="Value"
              onChange={(e) => { const next = [...form.stats]; next[i] = { ...next[i], value: e.target.value }; setForm((p) => ({ ...p, stats: next })); }}
              style={{ width: 80, padding: "8px 10px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }} />
            <input type="text" value={stat.label} placeholder="Label"
              onChange={(e) => { const next = [...form.stats]; next[i] = { ...next[i], label: e.target.value }; setForm((p) => ({ ...p, stats: next })); }}
              style={{ flex: 1, padding: "8px 10px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, color: T.bone, fontSize: 13 }} />
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>EXPERTISE</p>
        {(form.expertise ?? []).map((item, i) => (
          <div key={i} style={{ marginBottom: 10, padding: 12, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <input value={item.title} placeholder="Title"
                onChange={(e) => { const next = [...form.expertise]; next[i] = { ...next[i], title: e.target.value }; setForm((p) => ({ ...p, expertise: next })); }}
                style={{ flex: 1, padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.bone, fontSize: 13 }} />
              <button onClick={() => setForm((p) => ({ ...p, expertise: p.expertise.filter((_, j) => j !== i) }))}
                style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <textarea value={item.desc} rows={2} placeholder="Description"
              onChange={(e) => { const next = [...form.expertise]; next[i] = { ...next[i], desc: e.target.value }; setForm((p) => ({ ...p, expertise: next })); }}
              style={{ width: "100%", padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.bone, fontSize: 12, resize: "vertical" }} />
          </div>
        ))}
        <button onClick={() => setForm((p) => ({ ...p, expertise: [...(p.expertise ?? []), { title: "", desc: "" }] }))}
          style={{ padding: "6px 12px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, color: T.teal, fontSize: 12, cursor: "pointer" }}>
          + Add Expertise
        </button>
      </div>

      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>CAPABILITIES</p>
        {Object.entries(form.capabilities ?? {}).map(([group, skills], gi) => (
          <div key={gi} style={{ marginBottom: 10, padding: 12, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <input value={group}
                onChange={(e) => { const entries = Object.entries(form.capabilities); entries[gi][0] = e.target.value; setForm((p) => ({ ...p, capabilities: Object.fromEntries(entries) })); }}
                style={{ flex: 1, padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.gold, fontSize: 13, fontWeight: 600 }} />
              <button onClick={() => { const next = { ...form.capabilities }; delete next[group]; setForm((p) => ({ ...p, capabilities: next })); }}
                style={{ background: "none", border: "none", color: T.ember, cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <input value={skills.join(", ")} placeholder="Comma-separated skills"
              onChange={(e) => { const entries = Object.entries(form.capabilities); entries[gi][1] = e.target.value.split(",").map((s) => s.trim()).filter(Boolean); setForm((p) => ({ ...p, capabilities: Object.fromEntries(entries) })); }}
              style={{ width: "100%", padding: "6px 10px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, color: T.bone, fontSize: 12 }} />
          </div>
        ))}
        <button onClick={() => setForm((p) => ({ ...p, capabilities: { ...(p.capabilities ?? {}), "New Group": [] } }))}
          style={{ padding: "6px 12px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, color: T.teal, fontSize: 12, cursor: "pointer" }}>
          + Add Group
        </button>
      </div>

      <button onClick={save} disabled={saving}
        style={{ padding: "12px 32px", background: T.green, border: "none", borderRadius: 6, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
