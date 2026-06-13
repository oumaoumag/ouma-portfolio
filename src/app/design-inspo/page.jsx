"use client";
import { useState } from "react";

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
// Palette: Deep forest night + Kente gold + Sunset red-orange + Adinkra bone + 
//          Nile teal + Electric green (inherited from current brand)
const T = {
  bg:       "#0A0D08",   // deep forest night
  surface:  "#111610",   // lifted surface
  card:     "#181E13",   // card bg
  border:   "#2A3320",   // subtle border

  gold:     "#D4A017",   // Kente gold
  goldHi:   "#F5C842",   // gold highlight
  ember:    "#E8521A",   // sunset ember
  ember2:   "#FF8C42",   // ember mid
  teal:     "#0ABFA3",   // Nile teal
  green:    "#00BD59",   // brand electric green
  bone:     "#EDE7D9",   // Adinkra bone
  muted:    "#8A9E7A",   // forest muted

  grad1: "linear-gradient(135deg, #D4A017 0%, #E8521A 50%, #0ABFA3 100%)",
  grad2: "linear-gradient(90deg, #00BD59 0%, #0ABFA3 40%, #D4A017 100%)",
  grad3: "linear-gradient(180deg, #0A0D08 0%, #0D1A0F 50%, #0A0D08 100%)",
  textGrad: "linear-gradient(90deg, #D4A017, #E8521A, #0ABFA3)",
};

// ── KENTE PATTERN SVG ─────────────────────────────────────────────────────────
const KenteStripe = ({ vertical = false }) => (
  <svg width={vertical ? 12 : "100%"} height={vertical ? "100%" : 12} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id={`kente-${vertical}`} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="6" height="24" fill={T.gold} opacity=".9"/>
        <rect x="6" width="6" height="24" fill={T.ember} opacity=".8"/>
        <rect x="12" width="6" height="24" fill={T.teal} opacity=".7"/>
        <rect x="18" width="6" height="24" fill={T.green} opacity=".8"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#kente-${vertical})`}/>
  </svg>
);

// ── ADINKRA SYMBOL (Gye Nyame inspired) ──────────────────────────────────────
const AdinkraGlyph = ({ size = 40, color = T.gold, opacity = 0.3 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
    <circle cx="20" cy="20" r="18" stroke={color} strokeWidth="1.5" fill="none"/>
    <path d="M20 4 C28 10 36 16 36 24 C36 32 28 36 20 36 C12 36 4 32 4 24 C4 16 12 10 20 4Z" stroke={color} strokeWidth="1" fill="none"/>
    <circle cx="20" cy="20" r="6" stroke={color} strokeWidth="1.5" fill="none"/>
    <line x1="20" y1="2" x2="20" y2="38" stroke={color} strokeWidth="1"/>
    <line x1="2" y1="20" x2="38" y2="20" stroke={color} strokeWidth="1"/>
  </svg>
);

// ── GRADIENT TEXT ─────────────────────────────────────────────────────────────
const GText = ({ children, style = {}, tag = "span" }) => {
  const Tag = tag;
  return (
    <Tag style={{
      background: T.grad1,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      ...style
    }}>{children}</Tag>
  );
};

// ── SECTION LABEL ─────────────────────────────────────────────────────────────
const EyebrowLabel = ({ children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
    <div style={{ width: 24, height: 2, background: T.grad2, borderRadius: 2 }}/>
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.2em", color: T.teal, textTransform: "uppercase" }}>
      {children}
    </span>
    <div style={{ width: 24, height: 2, background: T.grad2, borderRadius: 2 }}/>
  </div>
);

// ── COLOR SWATCH ─────────────────────────────────────────────────────────────
const Swatch = ({ hex, name, role }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 80 }}>
    <div style={{
      width: "100%", height: 52, borderRadius: 8, background: hex,
      border: `1px solid ${T.border}`, position: "relative", overflow: "hidden"
    }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)" }}/>
    </div>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: T.bone, letterSpacing: "0.05em" }}>{hex}</div>
    <div style={{ fontSize: 11, color: T.muted }}>{name}</div>
    <div style={{ fontSize: 10, color: T.gold, fontStyle: "italic" }}>{role}</div>
  </div>
);

// ── FONT SPECIMEN ─────────────────────────────────────────────────────────────
const FontSpec = ({ name, sample, role, weight, note }) => (
  <div style={{ padding: "16px 20px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, marginBottom: 12 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: T.teal, textTransform: "uppercase", letterSpacing: "0.15em" }}>{role}</span>
      <span style={{ fontSize: 10, color: T.muted }}>{weight}</span>
    </div>
    <div style={{ fontSize: 28, fontFamily: name, fontWeight: weight.split("/")[0], color: T.bone, lineHeight: 1.1, marginBottom: 6 }}>{sample}</div>
    <div style={{ fontSize: 11, color: T.muted }}>{name} — {note}</div>
  </div>
);

// ── SECTION STRUCTURE CARD ────────────────────────────────────────────────────
const StructureCard = ({ icon, title, tab, content, accent = T.gold }) => (
  <div style={{
    background: T.card,
    border: `1px solid ${T.border}`,
    borderTop: `3px solid ${accent}`,
    borderRadius: 12,
    padding: "16px 18px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: T.bone, fontFamily: "'Outfit', sans-serif" }}>{title}</span>
      </div>
      {tab && <span style={{ fontSize: 9, fontFamily: "'Space Mono', monospace", background: accent + "22", color: accent, padding: "2px 8px", borderRadius: 4, letterSpacing: "0.1em", textTransform: "uppercase" }}>Tab</span>}
    </div>
    <div style={{ fontSize: 11, color: T.muted, lineHeight: 1.6 }}>{content}</div>
  </div>
);

// ── MOTION CARD ────────────────────────────────────────────────────────────────
const MotionChip = ({ label, detail }) => (
  <div style={{ padding: "10px 14px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, marginBottom: 8 }}>
    <div style={{ fontSize: 12, color: T.bone, fontWeight: 600 }}>{label}</div>
    <div style={{ fontSize: 10, color: T.muted, marginTop: 2 }}>{detail}</div>
  </div>
);

// ── WIREFRAME SECTION ─────────────────────────────────────────────────────────
const WireBlock = ({ h = 16, color = T.border, radius = 6, mb = 0, label }) => (
  <div style={{ position: "relative", marginBottom: mb }}>
    <div style={{ height: h, background: color, borderRadius: radius, opacity: 0.7 }}/>
    {label && <div style={{ position: "absolute", top: "50%", left: 8, transform: "translateY(-50%)", fontSize: 8, color: T.muted, fontFamily: "monospace" }}>{label}</div>}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function DesignInspo() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Palette & Type", "Layout & Structure", "Sections Map", "Motion & Details"];

  return (
    <div style={{
      background: T.bg,
      minHeight: "100vh",
      fontFamily: "'Outfit', 'Inter', sans-serif",
      color: T.bone,
      padding: "0 0 60px",
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&family=Space+Mono:wght@400;700&family=Playfair+Display:wght@700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; background: ${T.bg}; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }
      `}</style>

      {/* ── KENTE HEADER STRIPE ── */}
      <div style={{ height: 8 }}><KenteStripe/></div>

      {/* ── HERO AREA ── */}
      <div style={{
        position: "relative",
        padding: "48px 32px 40px",
        overflow: "hidden",
        borderBottom: `1px solid ${T.border}`,
      }}>
        {/* Bg adinkra pattern */}
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{ position: "absolute", top: `${[10,20,60,70,30,50][i]}%`, left: `${[5,20,40,60,75,90][i]}%`, pointerEvents: "none" }}>
            <AdinkraGlyph size={[60,40,80,50,45,70][i]} opacity={[0.08,0.06,0.1,0.07,0.09,0.05][i]}/>
          </div>
        ))}

        <EyebrowLabel>Design System · Ouma Godwin Portfolio v2</EyebrowLabel>
        <h1 style={{
          fontSize: "clamp(32px, 6vw, 64px)",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
          lineHeight: 1.05,
          marginBottom: 12,
          letterSpacing: "-0.02em",
        }}>
          <GText>Pan-African</GText>
          <br/>
          <span style={{ color: T.bone }}>Digital Identity</span>
        </h1>
        <p style={{ color: T.muted, fontSize: 14, maxWidth: 520, lineHeight: 1.7, marginBottom: 24 }}>
          A design direction for Ouma Godwin — software engineer, storyteller, activist, founder. 
          The system fuses Kente geometry, Adinkra symbolism, and African sunset gradients with 
          a modern, high-contrast typographic voice.
        </p>

        {/* Identity tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {["⌨️ Dev / DevOps","⛓️ Blockchain","🌍 Activist","📸 Visual Storyteller","✍️ Writer","🎙️ Founder","🏗️ Community Builder"].map(tag => (
            <span key={tag} style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 20,
              background: T.surface, border: `1px solid ${T.border}`, color: T.bone,
              fontFamily: "'Space Mono', monospace", letterSpacing: "0.05em"
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{
        display: "flex", gap: 0, borderBottom: `1px solid ${T.border}`,
        background: T.surface, overflowX: "auto",
      }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActiveTab(i)} style={{
            padding: "14px 20px",
            background: "none",
            border: "none",
            borderBottom: activeTab === i ? `2px solid ${T.gold}` : "2px solid transparent",
            color: activeTab === i ? T.gold : T.muted,
            fontFamily: "'Outfit', sans-serif",
            fontSize: 13,
            fontWeight: activeTab === i ? 700 : 400,
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "color 0.2s",
          }}>{t}</button>
        ))}
      </div>

      {/* ── TAB CONTENT ── */}
      <div style={{ padding: "32px 28px", maxWidth: 860, margin: "0 auto" }}>

        {/* ━━━ TAB 0: PALETTE & TYPE ━━━ */}
        {activeTab === 0 && (
          <div>
            <EyebrowLabel>Color System</EyebrowLabel>
            <h2 style={{ fontSize: 22, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>
              African Sunset Palette
            </h2>
            <p style={{ color: T.muted, fontSize: 13, marginBottom: 24, lineHeight: 1.6 }}>
              Rooted in the colours of the continent — gold of the savanna, ember of the setting sun, 
              teal of the Nile, electric green of growth, on a deep forest-night base.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))", gap: 16, marginBottom: 40 }}>
              <Swatch hex={T.bg} name="Forest Night" role="Background"/>
              <Swatch hex={T.surface} name="Raised Surface" role="Cards / Nav"/>
              <Swatch hex={T.gold} name="Kente Gold" role="Primary Accent"/>
              <Swatch hex={T.goldHi} name="Gold Highlight" role="Hover / Glow"/>
              <Swatch hex={T.ember} name="Sunset Ember" role="CTA / Energy"/>
              <Swatch hex={T.ember2} name="Ember Mid" role="Gradients"/>
              <Swatch hex={T.teal} name="Nile Teal" role="Links / Tags"/>
              <Swatch hex={T.green} name="Electric Green" role="Brand / Success"/>
              <Swatch hex={T.bone} name="Adinkra Bone" role="Body Text"/>
              <Swatch hex={T.muted} name="Forest Muted" role="Secondary Text"/>
            </div>

            {/* Gradient showcase */}
            <EyebrowLabel>Gradient Language</EyebrowLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 40 }}>
              {[
                { label: "Hero / Headlines", g: T.grad1 },
                { label: "Dividers / Borders", g: T.grad2 },
                { label: "Kente Stripe", g: "linear-gradient(90deg, #D4A017, #E8521A, #0ABFA3, #00BD59)" },
                { label: "Radial Glow (hero bg)", g: "radial-gradient(circle at 40% 50%, #D4A01720 0%, transparent 70%)" },
              ].map(({ label, g }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 200, height: 24, borderRadius: 6, background: g, flexShrink: 0 }}/>
                  <span style={{ fontSize: 12, color: T.muted, fontFamily: "monospace" }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Typography */}
            <EyebrowLabel>Typography System</EyebrowLabel>
            <FontSpec name="Playfair Display" sample="Ouma Godwin" role="Display / Hero" weight="900" note="Serif anchor — gravitas, story, African editorial energy"/>
            <FontSpec name="Outfit" sample="Building the future of Web3 in Africa" role="Body / UI" weight="400/600" note="Clean geometric sans — modern, readable, versatile"/>
            <FontSpec name="Space Mono" sample="0x1A · GH · KE · Web3" role="Code / Labels / Tags" weight="400/700" note="Monospace for tech credentials and metadata"/>

            {/* Type scale */}
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20, marginTop: 8 }}>
              <div style={{ marginBottom: 14 }}>
                <span style={{ fontSize: 10, color: T.teal, fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.15em" }}>Scale Preview</span>
              </div>
              {[
                { label: "Hero", size: 48, font: "'Playfair Display'", w: 900, text: "Ouma²" },
                { label: "H1", size: 32, font: "'Playfair Display'", w: 700, text: "Software × Culture" },
                { label: "H2", size: 22, font: "'Outfit'", w: 700, text: "Projects & Work" },
                { label: "Body", size: 15, font: "'Outfit'", w: 400, text: "Fullstack engineer. Blockchain builder. Visual storyteller. Pan-African activist." },
                { label: "Caption", size: 11, font: "'Space Mono'", w: 400, text: "Nairobi · Kenya · Est. 2019" },
              ].map(({ label, size, font, w, text }) => (
                <div key={label} style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 10, borderBottom: `1px solid ${T.border}`, paddingBottom: 10 }}>
                  <span style={{ width: 52, fontSize: 9, color: T.muted, fontFamily: "monospace", flexShrink: 0 }}>{label}</span>
                  <span style={{ fontFamily: font, fontSize: size, fontWeight: w, color: T.bone, lineHeight: 1.1 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ━━━ TAB 1: LAYOUT & STRUCTURE ━━━ */}
        {activeTab === 1 && (
          <div>
            <EyebrowLabel>Layout Concept</EyebrowLabel>
            <h2 style={{ fontSize: 22, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>
              Editorial Grid with Kente Rhythm
            </h2>
            <p style={{ color: T.muted, fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>
              The layout uses a magazine-editorial structure — large type theses, sidebar metadata, 
              full-bleed image moments — bounded by thin Kente stripe dividers as cultural signature.
            </p>

            {/* Wireframe: Hero */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 10, color: T.teal, fontFamily: "monospace", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                — Hero Section
              </div>
              <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 16 }}>
                <div style={{ height: 4, background: "linear-gradient(90deg, #D4A017, #E8521A, #0ABFA3, #00BD59)", borderRadius: 2, marginBottom: 12 }}/>
                <WireBlock h={8} color={T.surface} mb={10} label="NAVBAR · logo · links · CTA"/>
                <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                  <div style={{ flex: 1 }}>
                    <WireBlock h={10} color={T.gold + "40"} mb={8} label="EYEBROW · location + pronouns"/>
                    <WireBlock h={48} color={T.gold + "20"} mb={8} label="HERO NAME · Playfair Display 900"/>
                    <WireBlock h={14} color={T.surface} mb={8} label="ROLES · typewriter animation"/>
                    <WireBlock h={36} color={T.surface} mb={8} label="PERSONAL STATEMENT · 2 lines"/>
                    <div style={{ display: "flex", gap: 8 }}>
                      <WireBlock h={28} color={T.ember + "40"} label="CTA Button"/>
                      <WireBlock h={28} color={T.surface} label="Secondary"/>
                    </div>
                  </div>
                  <div style={{ width: 140, background: T.surface, borderRadius: 8, padding: 8, display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                    <div style={{ width: 100, height: 100, borderRadius: "50%", background: `linear-gradient(135deg, ${T.gold}40, ${T.teal}40)`, border: `2px solid ${T.gold}` }}/>
                    <WireBlock h={8} color={T.surface} label="name"/>
                    <div style={{ display: "flex", gap: 4 }}>
                      {[T.gold, T.teal, T.ember, T.green].map(c => (
                        <div key={c} style={{ width: 20, height: 20, borderRadius: "50%", background: c + "60" }}/>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {["Dev","Web3","Writer","Activist","Founder"].map(t => (
                    <span key={t} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4, padding: "2px 8px", fontSize: 9, color: T.muted }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Wireframe: Tabs Navigation */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 10, color: T.teal, fontFamily: "monospace", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                — Tabbed Navigation (Sticky after hero)
              </div>
              <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${T.border}`, marginBottom: 12, overflowX: "auto" }}>
                  {["About Me","Work","Projects","Media","Writing","Contact"].map((t, i) => (
                    <div key={t} style={{
                      padding: "8px 14px", fontSize: 11, fontFamily: "'Space Mono', monospace",
                      color: i === 0 ? T.gold : T.muted,
                      borderBottom: i === 0 ? `2px solid ${T.gold}` : "2px solid transparent",
                      whiteSpace: "nowrap",
                    }}>{t}</div>
                  ))}
                </div>
                <div style={{ fontSize: 10, color: T.muted }}>
                  Each tab reveals its section content below — no page reload. 
                  Active tab gets gold underline + subtle background pulse.
                </div>
              </div>
            </div>

            {/* Wireframe: Projects carousel */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 10, color: T.teal, fontFamily: "monospace", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                — Projects Carousel
              </div>
              <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 10, overflowX: "hidden" }}>
                  {[T.ember, T.teal, T.gold].map((c, i) => (
                    <div key={i} style={{
                      minWidth: i === 0 ? 200 : 160,
                      height: 100,
                      background: T.surface,
                      borderRadius: 8,
                      border: `1px solid ${c}40`,
                      borderTop: `3px solid ${c}`,
                      padding: 10,
                    }}>
                      <div style={{ width: "70%", height: 8, background: c + "40", borderRadius: 4, marginBottom: 6 }}/>
                      <div style={{ width: "90%", height: 6, background: T.border, borderRadius: 4, marginBottom: 4 }}/>
                      <div style={{ width: "60%", height: 6, background: T.border, borderRadius: 4 }}/>
                    </div>
                  ))}
                  <div style={{ display: "flex", alignItems: "center", padding: "0 8px", color: T.muted, fontSize: 18 }}>›</div>
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
                  {[T.gold, T.border, T.border].map((c, i) => (
                    <div key={i} style={{ width: i === 0 ? 20 : 8, height: 4, borderRadius: 2, background: c }}/>
                  ))}
                </div>
              </div>
            </div>

            {/* Signature element */}
            <div style={{ background: `linear-gradient(135deg, ${T.gold}12, ${T.ember}08)`, border: `1px solid ${T.gold}30`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <AdinkraGlyph size={32} color={T.gold} opacity={0.8}/>
                <span style={{ fontSize: 14, fontWeight: 700, color: T.gold }}>Signature Element</span>
              </div>
              <p style={{ fontSize: 13, color: T.bone, lineHeight: 1.7 }}>
                The <strong style={{ color: T.gold }}>Kente stripe</strong> — the 8px band of rotating Pan-African colours — runs across every section divider and the top of each card. 
                It's a cultural fingerprint that makes this portfolio unmistakably Ouma's, not a template. 
                Combined with Adinkra ghost-glyphs as background texture in the hero and about sections, 
                the site feels like a gallery that belongs to a continent, not just a developer.
              </p>
            </div>
          </div>
        )}

        {/* ━━━ TAB 2: SECTIONS MAP ━━━ */}
        {activeTab === 2 && (
          <div>
            <EyebrowLabel>Information Architecture</EyebrowLabel>
            <h2 style={{ fontSize: 22, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>
              Every Voice, One Stage
            </h2>
            <p style={{ color: T.muted, fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>
              All your identities surface without repetition — each section has a single job, 
              a unique accent colour, and a display format that suits its content.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <StructureCard icon="🌅" title="Hero" accent={T.gold}
                content="Name + animated role-switcher ('developer → storyteller → activist →'). Short 1-line personal statement. CTA: 'See My Work' + 'Download 1-Pager'. Avatar with Pan-African gradient ring."
              />
              <StructureCard icon="🧬" title="About Me" tab accent={T.teal}
                content="Bio, personal statement, vision & beliefs in tab panels. Adinkra glyph bg texture. Stat counters: projects built, communities, years active."
              />
              <StructureCard icon="💼" title="Work & Experience" tab accent={T.ember}
                content="Timeline-style cards with employer logos, role, period, and key wins. Filter: Full-time / Freelance / Volunteer. Kente-stripe left border per card."
              />
              <StructureCard icon="🛠️" title="Projects" tab accent={T.green}
                content="Filterable carousel: Software / Photography / Events / Communities / Web3. Each card: cover image, stack chips, GitHub + live link. Swipe on mobile."
              />
              <StructureCard icon="📸" title="Creative Gallery" tab accent={T.gold}
                content="Full-width masonry / slider of photography and visual creations. Lightbox on click. Caption with location + context. Albums grouped by project."
              />
              <StructureCard icon="🎙️" title="Media & Writing" tab accent={T.teal}
                content="Three sub-tabs: Blogs · Vlogs & Podcasts · Visual Creations. Cards link out to external platforms. Featured piece hero at top per tab."
              />
              <StructureCard icon="🌱" title="Beliefs & Hobbies" accent={T.ember}
                content="Short manifesto-style section. 3–4 belief statements in large pull-quote style. Hobbies as icon chips — no lists, just visual glyphs."
              />
              <StructureCard icon="📬" title="Contact" accent={T.green}
                content="Email, socials, location. 'Open to:' availability tags. Booking-style availability note. Keep it minimal — the focus is action, not decoration."
              />
            </div>

            {/* Content without repetition rule */}
            <div style={{ marginTop: 24, background: T.card, border: `1px solid ${T.ember}30`, borderLeft: `3px solid ${T.ember}`, borderRadius: 8, padding: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: T.ember, marginBottom: 8 }}>⚡ No-Repetition Rules</div>
              <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.8 }}>
                • <strong style={{ color: T.bone }}>Bio</strong> lives in About Me only — hero just gets the tagline.<br/>
                • <strong style={{ color: T.bone }}>Tech stack</strong> lives in Projects cards, not a separate "Skills" section.<br/>
                • <strong style={{ color: T.bone }}>Social links</strong> appear once — in Contact (not scattered in nav + footer + hero).<br/>
                • <strong style={{ color: T.bone }}>Photography</strong> is its own gallery section — not re-listed under Projects.<br/>
                • <strong style={{ color: T.bone }}>1-Pager / Speech</strong> — downloadable PDF linked from hero CTA only.
              </div>
            </div>
          </div>
        )}

        {/* ━━━ TAB 3: MOTION & DETAILS ━━━ */}
        {activeTab === 3 && (
          <div>
            <EyebrowLabel>Motion Language</EyebrowLabel>
            <h2 style={{ fontSize: 22, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>
              Deliberate Movement, African Rhythm
            </h2>
            <p style={{ color: T.muted, fontSize: 13, marginBottom: 24, lineHeight: 1.6 }}>
              Every animation has a cultural mood reference — not arbitrary easing curves.
            </p>

            <MotionChip label="Hero Name · Staggered letter reveal" detail="Each letter drops in with 0.04s stagger — like a drumbeat intro. Ease: spring(stiffness 120, damping 14)"/>
            <MotionChip label="Role Switcher · Slide + fade on interval" detail="'Developer' fades out upward, next role fades in from below. 2.8s cadence. No loop jank."/>
            <MotionChip label="Kente Stripe · Slow scroll parallax" detail="The top 8px Kente stripe shifts at 0.3× scroll speed — creates depth without distraction."/>
            <MotionChip label="Project Cards · Scale on hover" detail="scale(1.03) + borderTop glows to full-opacity. Duration: 220ms ease-out. Card shadow lifts."/>
            <MotionChip label="Section Entry · Fade-up on scroll" detail="Y: 20px → 0, opacity 0 → 1. Intersection observer. 60ms delay between staggered children."/>
            <MotionChip label="Tab Switch · Slide content" detail="Outgoing panel slides left + fades. Incoming slides from right. Duration: 280ms cubic-bezier(0.4,0,0.2,1)."/>
            <MotionChip label="Gallery / Carousel · Momentum drag" detail="Touch-draggable with velocity-based momentum. Snap to nearest card. Rubber-band at edges."/>
            <MotionChip label="Adinkra glyphs · Ambient float" detail="Hero bg glyphs drift ±6px vertically on a 8–14s sine. Extremely subtle — atmosphere not distraction."/>

            <div style={{ margin: "28px 0 16px" }}>
              <EyebrowLabel>Micro-Detail Spec</EyebrowLabel>
            </div>

            {/* Detail chips */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { icon: "◼", label: "Border radius", val: "8px cards · 20px chips · 0px dividers" },
                { icon: "✦", label: "Focus ring", val: `2px offset · ${T.gold} · visible on keyboard nav` },
                { icon: "▥", label: "Card hover glow", val: "box-shadow: 0 0 0 1px #D4A01740, 0 8px 32px #D4A01714" },
                { icon: "≡", label: "Section dividers", val: "Full-width Kente stripe (4px) between every major section" },
                { icon: "◎", label: "Avatar ring", val: `gradient(${T.gold} → ${T.ember} → ${T.teal}) · 2px · 4px gap` },
                { icon: "▸", label: "Link arrows", val: "Inline → arrow shifts right 4px on hover · 150ms ease" },
                { icon: "⬤", label: "Tag pills", val: `border: 1px solid color·40 · bg: color·10 · text: color` },
                { icon: "▰", label: "Progress / scroll", val: "Top progress bar in gold-ember-teal gradient, 2px height" },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, padding: "12px 14px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: T.gold, fontSize: 12, marginTop: 1 }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: T.bone, marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: 10, color: T.muted, lineHeight: 1.5 }}>{val}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Vibe check */}
            <div style={{ marginTop: 28, background: `linear-gradient(135deg, ${T.gold}10, ${T.ember}06, ${T.teal}08)`, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>🌍</span>
                <span style={{ fontWeight: 700, color: T.bone, fontSize: 14 }}>The Vibe Check</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {[
                  { word: "Pan-African", c: T.gold }, { word: "Technical", c: T.teal }, { word: "Activist Energy", c: T.ember },
                  { word: "Cool", c: T.green }, { word: "Fun", c: T.goldHi }, { word: "Editorial", c: T.bone },
                  { word: "Unique", c: T.teal }, { word: "Storytelling", c: T.ember }, { word: "Professional", c: T.gold },
                ].map(({ word, c }) => (
                  <span key={word} style={{
                    padding: "6px 14px", borderRadius: 20,
                    background: c + "14", border: `1px solid ${c}40`,
                    color: c, fontSize: 12, fontWeight: 600, fontFamily: "'Space Mono', monospace"
                  }}>{word}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── FOOTER ── */}
      <div style={{ height: 8, marginTop: 40 }}><KenteStripe/></div>
      <div style={{ textAlign: "center", padding: "16px", fontSize: 11, color: T.muted, fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em" }}>
        DESIGN SYSTEM · OUMA² · Pan-African Digital Identity
      </div>
    </div>
  );
}
