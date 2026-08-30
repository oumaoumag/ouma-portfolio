import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export async function generateStaticParams() {
  const filePath = join(process.cwd(), "data", "projects.json");
  if (!existsSync(filePath)) return [];
  const projects = JSON.parse(readFileSync(filePath, "utf8"));
  return projects.filter((p) => p.published && p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const projects = JSON.parse(readFileSync(join(process.cwd(), "data", "projects.json"), "utf8"));
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} · Ouma Godwin`, description: project.description };
}

const T = {
  bg: "#0A0D08", surface: "#111610", card: "#181E13",
  border: "#2A3320", gold: "#D4A017", ember: "#E8521A",
  teal: "#0ABFA3", green: "#00BD59", bone: "#EDE7D9", muted: "#8A9E7A",
};

const mono = "Space Mono, monospace";
const serif = "Playfair Display, serif";
const sans = "Outfit, sans-serif";

function SectionBlock({ label, children }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <p style={{ fontSize: 10, color: T.muted, fontFamily: mono, letterSpacing: "0.12em", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ display: "inline-block", width: 24, height: 1, background: T.border }} />
        {label}
      </p>
      {children}
    </div>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const filePath = join(process.cwd(), "data", "projects.json");
  if (!existsSync(filePath)) notFound();

  const projects = JSON.parse(readFileSync(filePath, "utf8"));
  const project = projects.find((p) => p.slug === slug && p.published);
  if (!project) notFound();

  const cover = Array.isArray(project.coverImage) ? project.coverImage[0] : project.coverImage;
  const gallery = Array.isArray(project.coverImage) ? project.coverImage.slice(1) : [];

  const caseStudySections = [
    { key: "problem", label: "THE PROBLEM" },
    { key: "idea",    label: "THE IDEA" },
    { key: "process", label: "PROCESS" },
    { key: "impact",  label: "IMPACT" },
  ].filter(({ key }) => project[key]);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.bone, fontFamily: sans }}>
      {/* Kente top bar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${T.gold}, ${T.ember}, ${T.teal}, ${T.green})`, zIndex: 50 }} />

      {/* Nav */}
      <nav style={{ padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${T.border}`, marginTop: 3 }}>
        <Link href="/" style={{ fontFamily: mono, fontSize: 13, color: T.gold, textDecoration: "none", letterSpacing: "0.05em" }}>← Ouma²</Link>
        <Link href="/#projects" style={{ fontSize: 12, color: T.muted, textDecoration: "none", fontFamily: mono }}>All Work</Link>
      </nav>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "56px 32px 96px" }}>

        {/* Category + year */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 20 }}>
          <span style={{ fontSize: 11, fontFamily: mono, color: T.teal, background: `${T.teal}12`, padding: "4px 12px", borderRadius: 20, border: `1px solid ${T.teal}30` }}>{project.category}</span>
          {project.year && <span style={{ fontSize: 11, fontFamily: mono, color: T.muted }}>{project.year}</span>}
          {project.featured && <span style={{ fontSize: 11, fontFamily: mono, color: T.gold, background: `${T.gold}12`, padding: "4px 10px", borderRadius: 20, border: `1px solid ${T.gold}30` }}>Featured</span>}
        </div>

        {/* Title */}
        <h1 style={{ fontFamily: serif, fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: 16, letterSpacing: "-0.01em" }}>{project.title}</h1>

        {/* Role */}
        {project.role && <p style={{ fontSize: 13, color: T.gold, fontFamily: mono, marginBottom: 24, letterSpacing: "0.04em" }}>{project.role}</p>}

        {/* Description */}
        <p style={{ fontSize: 17, color: T.muted, lineHeight: 1.75, maxWidth: 680, marginBottom: 48 }}>{project.description}</p>

        {/* Cover image */}
        {cover && (
          <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 12, overflow: "hidden", marginBottom: 56, border: `1px solid ${T.border}` }}>
            <Image src={cover} alt={project.title} fill style={{ objectFit: "cover" }} sizes="860px" priority />
          </div>
        )}

        {/* Meta grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 56 }}>
          {[
            { label: "Role", value: project.role },
            { label: "Year", value: project.year },
            { label: "Category", value: project.category },
          ].filter((m) => m.value).map(({ label, value }) => (
            <div key={label} style={{ padding: "16px 18px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8 }}>
              <div style={{ fontSize: 9, color: T.muted, fontFamily: mono, letterSpacing: "0.12em", marginBottom: 6 }}>{label.toUpperCase()}</div>
              <div style={{ fontSize: 14, color: T.bone }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Case study narrative sections */}
        {caseStudySections.map(({ key, label }) => (
          <SectionBlock key={key} label={label}>
            <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.8, maxWidth: 680 }}>{project[key]}</p>
          </SectionBlock>
        ))}

        {/* Tags */}
        {project.tags?.length > 0 && (
          <SectionBlock label="TECHNOLOGIES & TAGS">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {project.tags.map((tag) => (
                <span key={tag} style={{ fontSize: 12, fontFamily: mono, color: T.muted, background: T.surface, border: `1px solid ${T.border}`, padding: "6px 14px", borderRadius: 20 }}>{tag}</span>
              ))}
            </div>
          </SectionBlock>
        )}

        {/* Gallery */}
        {gallery.length > 0 && (
          <SectionBlock label="GALLERY">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
              {gallery.map((img, i) => (
                <div key={i} style={{ position: "relative", aspectRatio: "4/3", borderRadius: 8, overflow: "hidden", border: `1px solid ${T.border}` }}>
                  <Image src={img} alt={`${project.title} ${i + 2}`} fill style={{ objectFit: "cover" }} sizes="280px" />
                </div>
              ))}
            </div>
          </SectionBlock>
        )}

        {/* Links */}
        {(project.githubUrl || project.liveUrl) && (
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 8 }}>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                style={{ padding: "12px 24px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, color: T.bone, fontSize: 13, textDecoration: "none", fontFamily: mono }}>
                GitHub ↗
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                style={{ padding: "12px 24px", background: T.gold, border: "none", borderRadius: 8, color: "#0A0D08", fontSize: 13, textDecoration: "none", fontFamily: mono, fontWeight: 700 }}>
                Live Site ↗
              </a>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
