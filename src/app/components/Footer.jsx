import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const navLinks = [
    { title: "About", path: "#about" },
    { title: "Work", path: "#projects" },
    { title: "Projects", path: "#projects" },
    { title: "Media", path: "#blogs" },
    { title: "Contact", path: "#contact" },
  ];

  const socialLinks = [
    { Icon: FaGithub, href: "https://github.com/oumaoumag", label: "GitHub" },
    { Icon: FaLinkedin, href: "https://www.linkedin.com/in/ouma-ouma-a01716267/", label: "LinkedIn" },
    { Icon: FaTwitter, href: "https://x.com/ouma_godwin1", label: "Twitter" },
  ];

  return (
    <footer className="bg-surface text-bone">
      {/* Row 1: Kente Stripe */}
      <div className="h-1 bg-gradient-to-r from-gold via-ember via-teal to-green" />
      
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px] py-12">
        {/* Row 2: Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left: Logo + Tagline */}
          <div>
            <Link href="/" className="text-2xl font-display font-bold gradient-text inline-block mb-2">
              Ouma²
            </Link>
            <p className="text-muted text-xs font-body">
              Building systems with passion and precision
            </p>
          </div>
          
          {/* Center: Nav Links */}
          <div className="flex flex-wrap gap-4 items-center justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.title}
                href={link.path}
                className="text-[10px] font-mono text-muted hover:text-gold transition-colors duration-300 uppercase tracking-wider"
              >
                {link.title}
              </Link>
            ))}
          </div>
          
          {/* Right: Social Icons */}
          <div className="flex gap-4 justify-center md:justify-end items-center">
            {socialLinks.map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-gold transition-colors duration-300"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
        </div>
        
        {/* Row 3: Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-border">
          <p className="text-[10px] font-mono text-muted">
            © {new Date().getFullYear()} Ouma Godwin. All rights reserved.
          </p>
          <p className="text-[10px] font-mono text-muted">
            Made in Nairobi 🌍
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
