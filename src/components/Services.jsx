"use client";

import { motion } from "framer-motion";
import { BsBuilding, BsVectorPen, BsHouseGear, BsLayers, BsPalette } from "react-icons/bs";

const services = [
  {
    icon: BsBuilding,
    title: "Architecture",
    description: "We develop the full cycle of project documentation & full details. Our clients satisfaction is most.",
  },
  {
    icon: BsVectorPen,
    title: "Inter Design",
    description: "Iterative approaches to corporate strategy foster collaborative thinking to further proposition.",
  },
  {
    icon: BsHouseGear,
    title: "Interior Work",
    description: "We will take care of the interior designs, build & management of all kind of living projects.",
  },
  {
    icon: BsLayers,
    title: "2D/3D Layouts",
    description: "We offer professional online 2D and 3D interior designing which will help you visualize 3D.",
    bgImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: BsPalette,
    title: "Decoration art",
    description: "There are many known variations of passages of available but the majority have simply free text.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Intro Cell */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-accent"></div>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase">
                Services
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl font-outfit font-semibold mb-6">
              Services We&apos;re <br />
              <span className="text-accent font-light">Providing</span>
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-8">
              Made name within the industry for interiors that are intelligent, elegant & infused with passion.
            </p>
            <div>
              <button className="px-6 py-2 border border-white/20 text-white hover:border-accent hover:text-accent transition-colors duration-300 font-inter text-xs tracking-wide">
                Read More
              </button>
            </div>
          </motion.div>

          {/* Service Cards */}
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
              className="group relative overflow-hidden bg-surface p-10 border border-white/5 hover:border-accent/50 transition-all duration-300"
            >
              {/* Background Image for specific cards (like 2D/3D layout in reference) */}
              {service.bgImage && (
                <div className="absolute inset-0 z-0">
                  <img src={service.bgImage} alt={service.title} className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/20" />
                </div>
              )}

              <div className="relative z-10 flex flex-col items-center text-center h-full">
                <service.icon className="text-4xl text-accent mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-outfit font-medium text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
