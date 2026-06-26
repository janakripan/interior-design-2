"use client";

import { motion } from "framer-motion";
import { FiPhone } from "react-icons/fi";
import { BsHexagonFill } from "react-icons/bs";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Pages", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#testimonials" },
  { name: "Contact Us", href: "#contact" },
];

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-white/5 py-4"
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-outfit font-bold tracking-wide cursor-pointer">
          <BsHexagonFill className="text-accent text-3xl" />
          <span>Inaterior</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-sm font-inter text-foreground/80 hover:text-accent transition-colors duration-300"
            >
              {link.name} <span className="text-xs ml-0.5 opacity-50">▾</span>
            </a>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="hidden lg:flex items-center gap-3 border border-white/10 rounded-full px-5 py-2 text-sm text-accent">
          <FiPhone className="text-lg" />
          <span className="text-foreground">+123 4567 8910</span>
        </div>
      </div>
    </motion.header>
  );
}
