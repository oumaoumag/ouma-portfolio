"use client";
import { useState, useEffect } from "react";
import { T, INPUT } from "../_shared";

const LABEL = { display: "block", fontSize: 11, color: T.muted, marginBottom: 6, fontFamily: "Space Mono, monospace", letterSpacing: "0.05em" };

function Field({ label, children }) {
  return <div style={{ marginBottom: 16 }}><label style={LABEL}>{label}</label>{children}</div>;
}

function TextField({ label, path, form, set, multiline }) {
  const value = path.split(".").reduce((o, k) => o?.[k], form) ?? "";
  return (
    <Field label={label}>
      {multiline
        ? <textarea value={value} onChange={(e) => set(path, e.target.value)} rows={3} style={{ ...INPUT, resize: "vertical", fontFamily: "inherit" }} />
        : <input type="text" value={value} onChange={(e) => set(path, e.target.value)} style={INPUT} />}
    </Field>
  );
}

export default function HomepagePage() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const password = typeof window !== "undefined" ? sessionStorage.getItem("adminPassword") : "";

  useEffect(() => {
    fetch("/api/cms/content/homepage").then((r) => r.json()).then(setForm);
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
    const res = await fetch("/api/cms/content/homepage", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setToast(res.ok ? "Saved ✓" : "Save failed");
    setTimeout(() => setToast(null), 2000);
  };

  if (!form?.hero) return <p style={{ color: T.muted, fontSize: 13 }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 640 }}>
      {toast && (
        <div style={{ marginBottom: 16, padding: "10px 16px", background: toast === "Saved ✓" ? T.green : "#ef4444", borderRadius: 6, color: "white", fontSize: 13 }}>
          {toast}
        </div>
      )}

      <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>HERO</p>
      <TextField label="Eyebrow" path="hero.eyebrow" form={form} set={set} />
      <TextField label="Name" path="hero.name" form={form} set={set} />
      <TextField label="Title" path="hero.title" form={form} set={set} />
      <TextField label="Description" path="hero.description" form={form} set={set} multiline />
      <TextField label="Primary CTA Label" path="hero.primaryCta.label" form={form} set={set} />
      <TextField label="Primary CTA Link" path="hero.primaryCta.href" form={form} set={set} />
      <TextField label="Secondary CTA Label" path="hero.secondaryCta.label" form={form} set={set} />
      <TextField label="Secondary CTA Link" path="hero.secondaryCta.href" form={form} set={set} />
      <TextField label="Hero Image Path" path="hero.image" form={form} set={set} />

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>ROLES (TypeAnimation)</p>
        <textarea value={(form.hero?.roles ?? []).join(", ")}
          onChange={(e) => set("hero.roles", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
          rows={3} style={{ ...INPUT, resize: "vertical" }} />
        <p style={{ fontSize: 10, color: T.muted, marginTop: 4 }}>Comma-separated — each becomes a rotating role</p>
      </div>

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: T.muted, fontFamily: "Space Mono, monospace", letterSpacing: "0.08em", marginBottom: 16 }}>IDENTITY TAGS</p>
        <textarea value={(form.hero?.identityTags ?? []).join(", ")}
          onChange={(e) => set("hero.identityTags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
          rows={2} style={{ ...INPUT, resize: "vertical" }} />
        <p style={{ fontSize: 10, color: T.muted, marginTop: 4 }}>Comma-separated</p>
      </div>

      <div style={{ marginBottom: 32 }}>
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

      <button onClick={save} disabled={saving}
        style={{ padding: "12px 32px", background: T.green, border: "none", borderRadius: 6, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
