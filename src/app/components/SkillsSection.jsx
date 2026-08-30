"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaCode, FaReact, FaServer, FaDatabase, FaTools, FaCloud,
  FaAws, FaDocker, FaGitAlt, FaGithub, FaHtml5, FaCss3,
  FaJs, FaNodeJs, FaTerminal, FaFont, FaShip, FaNetworkWired,
  FaDesktop, FaPython,
} from "react-icons/fa";
import { DiMongodb, DiPostgresql, DiRust, DiCodeBadge, DiDjango } from "react-icons/di";
import { GoVerified } from "react-icons/go";
import { SiSolidity } from "react-icons/si";

const ICON_MAP = {
  "Go": <FaTerminal className="w-4 h-4" />,
  "Rust": <DiRust className="w-4 h-4" />,
  "Python": <FaPython className="w-4 h-4" />,
  "JavaScript": <FaJs className="w-4 h-4" />,
  "TypeScript": <DiCodeBadge className="w-4 h-4" />,
  "Solidity": <SiSolidity className="w-4 h-4" />,
  "HTML/CSS": <FaHtml5 className="w-4 h-4" />,
  "React": <FaReact className="w-4 h-4" />,
  "Next.js": <FaDesktop className="w-4 h-4" />,
  "TailwindCSS": <FaFont className="w-4 h-4" />,
  "UI/UX": <FaCss3 className="w-4 h-4" />,
  "Node.js": <FaNodeJs className="w-4 h-4" />,
  "Django": <DiDjango className="w-4 h-4" />,
  "Express": <FaServer className="w-4 h-4" />,
  "APIs": <FaNetworkWired className="w-4 h-4" />,
  "System Design": <FaTools className="w-4 h-4" />,
  "MongoDB": <DiMongodb className="w-4 h-4" />,
  "PostgreSQL": <DiPostgresql className="w-4 h-4" />,
  "Docker": <FaDocker className="w-4 h-4" />,
  "Kubernetes": <FaShip className="w-4 h-4" />,
  "Git": <FaGitAlt className="w-4 h-4" />,
  "GitHub": <FaGithub className="w-4 h-4" />,
  "Solidity Dev": <SiSolidity className="w-4 h-4" />,
  "Smart Contracts": <FaTerminal className="w-4 h-4" />,
  "AWS": <FaAws className="w-4 h-4" />,
  "Vercel": <GoVerified className="w-4 h-4" />,
};

const CATEGORY_ICON = {
  "Languages": <FaCode className="text-gold w-6 h-6" />,
  "Frontend": <FaReact className="text-water w-6 h-6" />,
  "Backend": <FaServer className="text-earth w-6 h-6" />,
  "Databases": <FaDatabase className="text-fire w-6 h-6" />,
  "DevOps & Tools": <FaTools className="text-teal w-6 h-6" />,
  "Web3 & Blockchain": <FaCloud className="text-air w-6 h-6" />,
};

const CATEGORY_COLOR = {
  "Languages": "from-gold to-goldHi",
  "Frontend": "from-water to-teal",
  "Backend": "from-earth to-green",
  "Databases": "from-ember to-ember2",
  "DevOps & Tools": "from-teal to-green",
  "Web3 & Blockchain": "from-gold to-teal",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const SkillsSection = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/api/cms/content/skills")
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, []);

  if (!categories.length) return null;

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-transparent to-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-display font-bold gradient-text mb-3 relative inline-block"
          >
            Technical Skills
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gold rounded-full" />
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted text-lg max-w-2xl mx-auto mt-6 font-body"
          >
            My technical toolkit and expertise across various technologies
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id || index}
              variants={itemVariants}
              className="bg-card backdrop-blur-sm p-6 rounded-xl border border-border shadow-lg hover:shadow-gold/10 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                {CATEGORY_ICON[category.title] || <FaCode className="text-gold w-6 h-6" />}
                <h3 className="text-xl font-semibold text-bone font-mono">{category.title}</h3>
              </div>
              <div className="space-y-5">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-gold">{ICON_MAP[skill.name] || <FaCode className="w-4 h-4" />}</span>
                        <span className="text-bone font-medium font-body">{skill.name}</span>
                      </div>
                      <span className="text-gold text-sm font-semibold font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-surface rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.3 * idx, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${CATEGORY_COLOR[category.title] || "from-gold to-teal"}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
