"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import NavLink from "./NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverlay";

const navLinks = [
  { title: "About", path: "#about" },
  { title: "Work", path: "#projects" },
  { title: "Projects", path: "#projects" },
  { title: "Media", path: "#blogs" },
  { title: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-2 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border/20">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[1200px]">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-2xl md:text-3xl font-display font-bold gradient-text">
            Ouma²
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <NavLink key={index} href={link.path} title={link.title} />
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="#contact"
            className="hidden md:inline-block px-4 py-2 text-sm font-body font-semibold rounded-md bg-gradient-to-br from-ember to-ember2 text-white hover:shadow-lg transition-all duration-300"
          >
            Let&apos;s Build
          </Link>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className="md:hidden flex items-center px-3 py-2 border rounded border-gold/50 text-bone hover:text-gold transition-colors"
          >
            {navbarOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-gold via-ember via-teal to-green transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Mobile Menu Overlay */}
      {navbarOpen && (
        <>
          <div 
            className="fixed inset-0 bg-forest-night/60 backdrop-blur-sm z-40"
            onClick={() => setNavbarOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-64 bg-surface border-l border-border z-50 shadow-2xl">
            <div className="flex justify-end p-4">
              <button onClick={() => setNavbarOpen(false)} className="text-bone hover:text-gold">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <MenuOverlay links={navLinks} />
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;