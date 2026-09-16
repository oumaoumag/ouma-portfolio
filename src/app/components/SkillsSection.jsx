"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode, FaReact, FaServer, FaDatabase, FaTools, FaCloud,
  FaAws, FaDocker, FaGitAlt, FaGithub, FaHtml5,
  FaJs, FaNodeJs, FaTerminal, FaShip, FaNetworkWired, FaPython,
} from "react-icons/fa";
import { DiMongodb, DiPostgresql, DiRust, DiCodeBadge, DiDjango } from "react-icons/di";
import { GoVerified } from "react-icons/go";
import { SiSolidity, SiTailwindcss, SiNextdotjs, SiTypescript } from "react-icons/si";

const ICON_MAP = {
  "Go": <FaTerminal />,
  "Rust": <DiRust />,
  "Python": <FaPython />,
  "JavaScript": <FaJs />,
  "TypeScript": <SiTypescript />,
  "Solidity": <SiSolidity />,
  "HTML/CSS": <FaHtml5 />,
  "React": <FaReact />,
  "Next.js": <SiNextdotjs />,
  "TailwindCSS": <SiTailwindcss />,
  "UI/UX": <FaCode />,
  "Node.js": <FaNodeJs />,
  "Django": <DiDjango />,
  "Express": <FaServer />,
  "APIs": <FaNetworkWired />,
  "System Design": <FaTools />,
  "MongoDB": <DiMongodb />,
  "PostgreSQL": <DiPostgresql />,
  "Docker": <FaDocker />,
  "Kubernetes": <FaShip />,
  "Git": <FaGitAlt />,
  "GitHub": <FaGithub />,
  "Solidity Dev": <SiSolidity />,
  "Smart Contracts": <FaTerminal />,
  "AWS": <FaAws />,
  "Vercel": <GoVerified />,
};

const CATEGORY_META = {
  "Languages": { icon: <FaCode />, color: "#D4A017", gradient: "from-gold to-goldHi", accent: "#D4A017" },
  "Frontend":  { icon: <FaReact />, color: "#0ABFA3", gradient: "from-teal to-green", accent: "#0ABFA3" },
  "Backend":   { icon: <FaServer />, color: "#00BD59", gradient: "from-green to-teal", accent: "#00BD59" },
  "Databases": { icon: <FaDatabase />, color: "#E8521A", gradient: "from-ember to-ember2", accent: "#E8521A" },
  "DevOps & Tools": { icon: <FaTools />, color: "#0ABFA3", gradient: "from-teal to-green", accent: "#0ABFA3" },
  "Web3 & Blockchain": { icon: <FaCloud />, color: "#D4A017", gradient: "from-gold to-teal", accent: "#D4A017" },
};

function SkillBar({ skill, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color }}>{ICON_MAP[skill.name] || <FaCode />}</span>
          <span className="text-bone text-sm font-body font-medium">{skill.name}</span>
        </div>
        <span className="text-xs font-mono font-semibold" style={{ color }}>{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-surface rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetch("/api/cms/content/skills")
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, []);

  if (!categories.length) return null;

  const active = categories[activeTab];
  const meta = CATEGORY_META[active?.title] || { color: "#D4A017", gradient: "from-gold to-teal", accent: "#D4A017", icon: <FaCode /> };

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-3"
          >
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-gold" />
            <span className="font-mono text-[11px] tracking-widest text-teal uppercase">Expertise</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-gold" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl gradient-text mb-3"
          >
            Technical Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted font-body text-base max-w-xl mx-auto"
          >
            My technical toolkit and expertise across various technologies
          </motion.p>
        </div>

        {/* Tab Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat, i) => {
            const m = CATEGORY_META[cat.title] || { color: "#D4A017", icon: <FaCode /> };
            const isActive = i === activeTab;
            return (
              <button
                key={cat.id || i}
                onClick={() => setActiveTab(i)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-all duration-300 border"
                style={{
                  background: isActive ? `${m.color}18` : "transparent",
                  borderColor: isActive ? m.color : "#2A3320",
                  color: isActive ? m.color : "#8A9E7A",
                }}
              >
                <span className="text-sm">{m.icon}</span>
                {cat.title}
              </button>
            );
          })}
        </motion.div>

        {/* Active Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border p-8"
            style={{ background: "#181E13", borderColor: `${meta.accent}30` }}
          >
            {/* Panel header */}
            <div className="flex items-center gap-3 mb-8">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{ background: `${meta.accent}20`, color: meta.accent }}
              >
                {meta.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-bone">{active.title}</h3>
                <p className="text-xs font-mono text-muted">{active.skills.length} technologies</p>
              </div>
              {/* Kente accent bar */}
              <div className="ml-auto h-1 w-24 rounded-full bg-gradient-kente opacity-60" />
            </div>

            {/* Skills grid — two columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
              {active.skills.map((skill, idx) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  color={meta.accent}
                  delay={idx * 0.06}
                />
              ))}
            </div>

            {/* Bottom stat strip */}
            <div className="mt-8 pt-6 border-t flex items-center gap-6" style={{ borderColor: `${meta.accent}20` }}>
              <div className="text-center">
                <div className="font-display font-bold text-2xl" style={{ color: meta.accent }}>
                  {Math.round(active.skills.reduce((s, sk) => s + sk.level, 0) / active.skills.length)}%
                </div>
                <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Avg. Proficiency</div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-2xl" style={{ color: meta.accent }}>
                  {active.skills.filter((sk) => sk.level >= 85).length}
                </div>
                <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Expert Level</div>
              </div>
              <div className="ml-auto flex flex-wrap gap-1.5 justify-end max-w-xs">
                {active.skills.slice(0, 4).map((sk) => (
                  <span
                    key={sk.name}
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono border"
                    style={{ borderColor: `${meta.accent}40`, color: meta.accent, background: `${meta.accent}10` }}
                  >
                    {sk.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All-skills overview dots */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex justify-center gap-2"
        >
          {categories.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === activeTab ? 24 : 6,
                height: 6,
                background: i === activeTab
                  ? (CATEGORY_META[categories[i].title]?.accent || "#D4A017")
                  : "#2A3320",
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
