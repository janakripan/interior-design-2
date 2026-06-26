"use client";

import { motion } from "framer-motion";

const projects = [
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598928506311-c55d43f07851?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616593969747-4797dc75033e?q=80&w=800&auto=format&fit=crop"
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-accent"></div>
            <p className="text-accent text-xs font-semibold tracking-widest uppercase">
              Our Best Projects
            </p>
            <div className="w-8 h-[1px] bg-accent"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-outfit font-semibold">
            Our Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group h-[300px] overflow-hidden"
            >
              <img 
                src={image} 
                alt={`Project ${index + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="px-6 py-2 border border-accent text-accent font-inter tracking-widest uppercase text-xs hover:bg-accent hover:text-white transition-colors duration-300">
                  View Project
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
