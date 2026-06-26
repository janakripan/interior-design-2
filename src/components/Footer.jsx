"use client";

import { BsHexagonFill } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-background py-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-outfit font-bold tracking-wide">
          <BsHexagonFill className="text-accent text-2xl" />
          <span>Inaterior</span>
        </div>

        {/* Copyright */}
        <p className="text-muted text-sm font-inter">
          &copy; {new Date().getFullYear()} Inaterior Design. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex gap-6 text-sm text-muted font-inter">
          <a href="#" className="hover:text-accent transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-accent transition-colors duration-300">Terms of Service</a>
        </div>

      </div>
    </footer>
  );
}
