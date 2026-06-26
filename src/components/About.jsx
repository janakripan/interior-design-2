"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Images Section */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full max-w-lg mx-auto lg:mx-0"
          >
            {/* Main large image */}
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop" 
              alt="Interior Design Process" 
              className="absolute top-0 right-0 w-4/5 h-[85%] object-cover shadow-2xl z-10"
            />
            {/* Smaller overlapping image */}
            <img 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop" 
              alt="Interior Details" 
              className="absolute bottom-0 left-0 w-3/5 h-[60%] object-cover shadow-2xl z-20 border-8 border-surface"
            />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-accent"></div>
              <p className="text-accent text-sm font-semibold tracking-widest uppercase">
                About Us
              </p>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-outfit font-semibold mb-8 leading-tight">
              Unmatched Award Winning <br /> Interior Design Service
            </h2>

            <div className="flex gap-6 mb-8">
              <div className="w-1 bg-accent shrink-0"></div>
              <p className="text-foreground text-lg font-medium font-outfit italic">
                Our signature design process comes standard... refresh, remodel, new and enjoyable design experience
              </p>
            </div>

            <p className="text-muted text-sm md:text-base leading-relaxed mb-10">
              Inaterior is interior design firm known worldwide for a superior project management and refined livable spaces. It takes a dream team to achieve dream design. Signature Satisfaction by design process is uniquely.
            </p>

            <div className="flex items-center gap-8">
              <button className="px-8 py-3 border border-white/20 text-white hover:border-accent hover:text-accent transition-colors duration-300 font-inter text-sm tracking-wide">
                Read More
              </button>
              {/* Signature Image Placeholder */}
              <div className="h-12 w-32 opacity-80 filter invert">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/f/f6/Signature_of_John_Hancock.svg" alt="Signature" className="h-full w-full object-contain opacity-70" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
