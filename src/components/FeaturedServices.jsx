"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BsBuilding, BsHouseGear, BsShop, BsLayers } from "react-icons/bs";

const featuredServices = [
  {
    icon: BsBuilding,
    title: "Architecture",
    description: "We develop the full cycle of project documentation & full details.",
    bgImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: BsHouseGear,
    title: "Interior Work",
    description: "We take care of the interior designs, build & management of living projects.",
    bgImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: BsShop,
    title: "Retail Designs",
    description: "We carefully plan with retail interior design which lead your business to success.",
    bgImage: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: BsLayers,
    title: "2D/3D Layouts",
    description: "We offer professional online 2D and 3D interior designing which will help.",
    bgImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
  }
];

export default function FeaturedServices() {
  const [activeTab, setActiveTab] = useState('designing');

  return (
    <section className="bg-surface py-24">
      
      {/* Living Stylishly Section */}
      <div className="container mx-auto px-6 md:px-12 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px]"
          >
             <img 
               src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop" 
               alt="Living Stylishly" 
               className="w-full h-full object-cover shadow-2xl"
             />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-outfit font-semibold mb-6">Living Stylishly</h2>
            <p className="text-muted text-sm leading-relaxed mb-8">
              Inaterior design consultancy firm that brings sensitivity to the design top restaurants, hotels, offices & homes around the world. We stand for quality, safety and credibility, so you could be sure about our work. Initially we started as a company specializing.
            </p>
            
            {/* Tabs */}
            <div className="flex gap-8 border-b border-white/10 mb-8 pb-2">
              <button 
                onClick={() => setActiveTab('designing')}
                className={`text-sm font-outfit font-medium pb-2 transition-colors ${activeTab === 'designing' ? 'text-accent border-b border-accent' : 'text-muted hover:text-white'}`}
              >
                Designing
              </button>
              <button 
                onClick={() => setActiveTab('approved')}
                className={`text-sm font-outfit font-medium pb-2 transition-colors ${activeTab === 'approved' ? 'text-accent border-b border-accent' : 'text-muted hover:text-white'}`}
              >
                Approved
              </button>
              <button 
                onClick={() => setActiveTab('guaranteed')}
                className={`text-sm font-outfit font-medium pb-2 transition-colors ${activeTab === 'guaranteed' ? 'text-accent border-b border-accent' : 'text-muted hover:text-white'}`}
              >
                Guaranteed
              </button>
            </div>
            
            <div className="flex gap-6 items-start">
               <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=300&auto=format&fit=crop" alt="Small details" className="w-32 h-32 object-cover" />
               <ul className="text-muted text-sm space-y-3">
                 <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"/> Quality and designs checks deeply</li>
                 <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"/> Periodic site review and timelines</li>
                 <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"/> Design development and strategy</li>
               </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Services Cards */}
      <div className="container mx-auto px-6 md:px-12 relative">
         <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-accent"></div>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase">
                Our Featured Services
              </p>
              <div className="w-8 h-[1px] bg-accent"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-outfit font-semibold">
              Interior Design Transformations
            </h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative h-[400px] overflow-hidden bg-background"
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <img src={service.bgImage} alt={service.title} className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                  <service.icon className="text-4xl text-accent mb-4 group-hover:-translate-y-2 transition-transform duration-300" />
                  <h3 className="text-xl font-outfit font-medium text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <button className="self-start px-5 py-2 border border-white/20 text-white hover:border-accent hover:text-accent transition-colors duration-300 font-inter text-xs tracking-wide">
                    Read More
                  </button>
                </div>
              </motion.div>
            ))}
         </div>
      </div>

    </section>
  );
}
