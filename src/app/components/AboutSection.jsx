"use client";
import React, { useState } from "react";
import TabButton from "./TabButton";
import { motion } from "framer-motion";
import Link from "next/link";

const AboutContent = {
  about: (
    <div className="text-gray-300">
      <p className="mb-3">
        I&apos;m a passionate software engineer with expertise in building robust and efficient systems. My journey has taken me from developing traditional web applications to exploring the cutting-edge world of Web3 and blockchain technologies.
      </p>
      <p>
        I&apos;ve created sophisticated applications like MilkNet dApp for dairy supply chain management and SuccorTrail for food aid distribution. I also enjoy building language interpreters like the Kisumu Language and working with text analysis algorithms in my Jam-Text project.
      </p>
    </div>
  ),
  expertise: (
    <div className="text-gray-300">
      <ul className="list-none space-y-3">
        {[
          { title: "Web Technologies", desc: "Expertise in creating responsive web applications using React, Next.js, and various front-end frameworks. Experience building DApps and integrating Web3 technologies." },
          { title: "Systems Programming", desc: "Proficient in Go and Rust for building efficient and concurrent systems, with a focus on performance optimization and memory safety." },
          { title: "Algorithms & Data", desc: "Strong foundation in algorithm design, data structures, text analysis, and pattern recognition for solving complex computational problems." },
          { title: "Language Design", desc: "Experience in building interpreters and compilers, with deep understanding of lexical analysis, parsing, and abstract syntax trees." }
        ].map((item, idx) => (
          <li key={idx} className="pl-0 flex flex-col">
            <span className="text-primary-400 font-semibold text-sm mb-1">{item.title}</span>
            <span className="text-gray-300 text-sm">{item.desc}</span>
          </li>
        ))}
      </ul>
    </div>
  ),
  projects: (
    <div className="text-gray-300">
      <ul className="list-none grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { title: "MilkNet dApp", desc: "Blockchain-powered dairy supply chain platform" },
          { title: "SuccorTrail", desc: "Blockchain solution for food aid distribution" },
          { title: "Jam-Text", desc: "Advanced text analysis algorithm project" },
          { title: "Kisumu Language", desc: "Toy interpreted programming language with REPL" }
        ].map((project, idx) => (
          <li key={idx} className="bg-[rgba(15,23,42,0.8)] p-3 rounded-lg border border-[rgba(120,120,180,0.1)]">
            <h4 className="text-primary-400 font-medium text-sm">{project.title}</h4>
            <p className="text-xs text-gray-400">{project.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  )
};

const AboutSection = () => {
  const [tab, setTab] = useState("about");

  // Adinkra SVG for background
  const AdinkraGlyph = ({ size = 60, opacity = 0.06, color = "#D4A017" }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
      <circle cx="20" cy="20" r="18" stroke={color} strokeWidth="1.5" fill="none"/>
      <path d="M20 4 C28 10 36 16 36 24 C36 32 28 36 20 36 C12 36 4 32 4 24 C4 16 12 10 20 4Z" stroke={color} strokeWidth="1" fill="none"/>
      <circle cx="20" cy="20" r="6" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="20" y1="2" x2="20" y2="38" stroke={color} strokeWidth="1"/>
      <line x1="2" y1="20" x2="38" y2="20" stroke={color} strokeWidth="1"/>
    </svg>
  );

  // Stats/metrics for the About section
  const stats = [
    { value: "4+", label: "Years Experience" },
    { value: "20+", label: "Projects" },
    { value: "3", label: "Web3 Apps" },
    { value: "5+", label: "Languages" }
  ];

  return (
    <section className="py-12 relative" id="about">
      {/* Adinkra background glyphs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
        <div className="absolute" style={{ top: '10%', left: '5%' }}>
          <AdinkraGlyph size={70} opacity={0.06} color="#0ABFA3" />
        </div>
        <div className="absolute" style={{ top: '60%', right: '8%' }}>
          <AdinkraGlyph size={80} opacity={0.07} color="#E8521A" />
        </div>
        <div className="absolute" style={{ top: '40%', left: '85%' }}>
          <AdinkraGlyph size={60} opacity={0.05} color="#D4A017" />
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Left column with stats */}
          <div className="md:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-display font-bold gradient-text mb-4">About Me</h2>
              
              {/* Stats integrated in the left column */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="bg-card/60 backdrop-blur-sm p-2 rounded-lg border border-border/40 text-center"
                  >
                    <h3 className="text-lg font-bold gradient-text font-body">
                      {stat.value}
                    </h3>
                    <p className="text-muted text-xs font-body">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <Link 
                  href="/Ouma_Godwin_Resume.pdf"
                  target="_blank"
                  className="w-full block text-center px-5 py-2 rounded-full bg-gradient-to-br from-ember to-ember2 hover:shadow-lg hover:shadow-ember/30 text-white font-body font-semibold transition-all duration-300 text-sm"
                >
                  Download CV
                </Link>
              </div>
            </motion.div>
          </div>
          
          {/* Right column with tab content */}
          <div className="md:col-span-2">
            <div className="flex flex-row mb-6 border-b border-border/40">
              {Object.keys(AboutContent).map((tabName) => (
                <TabButton 
                  key={tabName}
                  selectTab={() => setTab(tabName)}
                  active={tab === tabName}
                >
                  {tabName.charAt(0).toUpperCase() + tabName.slice(1)}
                </TabButton>
              ))}
            </div>

            <motion.div 
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4"
            >
              {AboutContent[tab]}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;