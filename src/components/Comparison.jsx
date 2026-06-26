"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { BsArrowsExpand } from "react-icons/bs";

export default function Comparison() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleDrag = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX ?? (e.touches ? e.touches[0].clientX : 0);
    const position = Math.max(0, Math.min(x - rect.left, rect.width));
    const percentage = (position / rect.width) * 100;
    setSliderPosition(percentage);
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-accent"></div>
            <p className="text-accent text-xs font-semibold tracking-widest uppercase">
              Our Process
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl font-outfit font-semibold">
            Let&apos;s Have A Look At What <br /> Creativity Is!
          </h2>
        </div>

        {/* Slider Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[400px] md:h-[600px] overflow-hidden cursor-ew-resize select-none"
          ref={containerRef}
          onMouseMove={(e) => e.buttons === 1 && handleDrag(e)}
          onTouchMove={handleDrag}
          onClick={handleDrag}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=1500&auto=format&fit=crop" 
              alt="After Design" 
              className="w-full h-full object-cover"
              draggable="false"
            />
            {/* Label */}
            <div className="absolute bottom-6 right-6 bg-background/80 backdrop-blur text-white px-6 py-2 text-sm font-outfit tracking-widest uppercase">
              After
            </div>
          </div>

          {/* Before Image (Foreground/Clipped) */}
          <div 
            className="absolute inset-0 w-full h-full border-r-2 border-white"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1500&auto=format&fit=crop" 
              alt="Before Design" 
              className="w-full h-full object-cover filter grayscale opacity-80"
              draggable="false"
            />
            <div className="absolute inset-0 bg-black/40" /> {/* Dark overlay to simulate before state */}
            {/* Label */}
            <div className="absolute bottom-6 left-6 bg-white text-background px-6 py-2 text-sm font-outfit tracking-widest uppercase">
              Before
            </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-background pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <BsArrowsExpand className="rotate-45 text-lg" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
