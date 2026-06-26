"use client";

import { motion } from "framer-motion";
import { FiPhone } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background with dark overlay and subtle vertical lines pattern */}
      <div className="absolute inset-0 z-0 flex justify-center">
        {/* Subtle grid lines */}
        <div className="w-full max-w-7xl h-full border-x border-white/5 flex">
          <div className="flex-1 border-r border-white/5" />
          <div className="flex-1 border-r border-white/5 hidden md:block" />
          <div className="flex-1 hidden md:block" />
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
              A Trendy Luxury
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-light leading-tight mb-6">
              Innovate You, <br />
              <span className="font-bold">Innovate Your <span className="text-accent">Home</span></span>
            </h1>
            <p className="text-muted text-base md:text-lg mb-10 leading-relaxed max-w-md">
              Interior design consultancy firm that brings sensitivity to the design top restaurants,
              hotels, offices & homes around the world.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <button className="px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-white transition-colors duration-300 font-inter text-sm tracking-wide">
                Read More
              </button>
              <div className="flex items-center gap-3 text-sm font-inter">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-accent">
                  <FiPhone />
                </div>
                <span>Call: 123 456 78910</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full"
          >
            {/* Using a modern bedroom from unsplash */}
            <img
              src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop"
              alt="Modern Luxury Bedroom"
              className="absolute inset-0 w-full h-full object-cover object-center shadow-2xl"
            />
            {/* Decorative border/box */}
            <div className="absolute -inset-4 border border-white/10 -z-10 hidden md:block translate-x-8 translate-y-8" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
