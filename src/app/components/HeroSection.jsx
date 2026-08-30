"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const AdinkraGlyph = ({ size = 60, opacity = 0.08, color = "#D4A017" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
    <circle cx="20" cy="20" r="18" stroke={color} strokeWidth="1.5" fill="none"/>
    <path d="M20 4 C28 10 36 16 36 24 C36 32 28 36 20 36 C12 36 4 32 4 24 C4 16 12 10 20 4Z" stroke={color} strokeWidth="1" fill="none"/>
    <circle cx="20" cy="20" r="6" stroke={color} strokeWidth="1.5" fill="none"/>
    <line x1="20" y1="2" x2="20" y2="38" stroke={color} strokeWidth="1"/>
    <line x1="2" y1="20" x2="38" y2="20" stroke={color} strokeWidth="1"/>
  </svg>
);

const glyphPositions = [
  { size: 70, top: "8%", left: "4%", opacity: 0.06, color: "#D4A017" },
  { size: 45, top: "15%", left: "22%", opacity: 0.05, color: "#0ABFA3" },
  { size: 85, top: "55%", left: "8%", opacity: 0.08, color: "#E8521A" },
  { size: 55, top: "20%", right: "5%", opacity: 0.06, color: "#D4A017" },
  { size: 65, top: "65%", right: "10%", opacity: 0.07, color: "#0ABFA3" },
  { size: 40, top: "80%", left: "45%", opacity: 0.05, color: "#E8521A" },
];

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
};

const HeroSection = () => {
  const [homepage, setHomepage] = useState(null);
  const [site, setSite] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/cms/content/homepage").then((r) => r.json()),
      fetch("/api/cms/content/site").then((r) => r.json()),
    ]).then(([homepageData, siteData]) => {
      setHomepage(homepageData);
      setSite(siteData);
    }).catch(console.error);
  }, []);

  if (!homepage || !site) return null;

  const { hero, stats } = homepage;
  const { social, identity } = site;

  return (
    <section className="relative w-full">
      {/* Adinkra Background Glyphs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {glyphPositions.map((glyph, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: glyph.top, left: glyph.left, right: glyph.right }}
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 8 + i * 2, ease: "easeInOut" }}
          >
            <AdinkraGlyph size={glyph.size} opacity={glyph.opacity} color={glyph.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column - 60% */}
        <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-2 mb-4"
          >
            <div className="w-6 h-0.5 bg-gradient-to-r from-gold to-teal" />
            <span className="font-mono text-[11px] tracking-widest text-teal uppercase">
              {hero.eyebrow}
            </span>
            <div className="w-6 h-0.5 bg-gradient-to-r from-teal to-gold" />
          </motion.div>

          {/* Hero Name */}
          <motion.h1
            className="font-display font-black mb-6 leading-[0.95]"
            style={{ fontSize: "clamp(40px, 7vw, 80px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {hero.name.split(" ").map((word) => (
              <span key={word} className="gradient-text block">{word}</span>
            ))}
          </motion.h1>

          {/* Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-teal font-body font-semibold text-xl md:text-2xl mb-6"
          >
            <TypeAnimation
              sequence={[
                "Founder", 1000,
                "Creative Technologist", 1000,
                "Systems Engineer", 1000,
                "Software Developer", 1000,
                "Film Maker", 1000,
                "Art Director", 1000,
                "Web3 Enthusiast", 1000,
                "Photographer", 1000,
                "Writer", 1000,
                "Community Builder", 1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-bone font-body text-base leading-relaxed mb-8 max-w-[480px] mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {hero.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link
              href={hero.primaryCta.href}
              className="px-6 py-3 rounded-full bg-gradient-to-br from-ember to-ember2 hover:shadow-lg hover:shadow-ember/30 text-white font-body font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              {hero.primaryCta.label} <span>▸</span>
            </Link>
            <Link
              href={hero.secondaryCta.href}
              target="_blank"
              className="px-6 py-3 rounded-full border-2 border-gold hover:border-goldHi bg-transparent hover:bg-card text-bone font-body font-semibold transition-all duration-300"
            >
              {hero.secondaryCta.label}
            </Link>
          </motion.div>

          {/* Identity Tags */}
          <motion.div
            className="flex flex-wrap gap-2 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            {hero.identityTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-[10px] font-mono tracking-wider bg-surface border border-border text-bone rounded-full"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right Column - 40% */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2"
        >
          {/* Avatar with Gradient Ring */}
          <div className="relative mb-6">
            <div
              className="relative rounded-full p-[3px] w-[160px] h-[160px] md:w-[220px] md:h-[220px]"
              style={{ background: "linear-gradient(135deg, #D4A017, #E8521A, #0ABFA3)" }}
            >
              <div className="absolute inset-[3px] rounded-full bg-card flex items-center justify-center overflow-hidden">
                <Image
                  src={hero.image}
                  alt={hero.name}
                  width={220}
                  height={220}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4 mb-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display font-bold text-2xl md:text-3xl gradient-text">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {Object.entries(social).map(([platform, href]) => {
              const Icon = socialIcons[platform];
              if (!Icon) return null;
              return (
                <Link
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-gold transition-colors duration-300"
                  aria-label={platform}
                >
                  <Icon className="w-5 h-5" />
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
