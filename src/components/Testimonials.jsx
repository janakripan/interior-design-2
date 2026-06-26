"use client";

import { motion } from "framer-motion";
import { FaQuoteRight, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Stella Dylan",
    role: "Co-manager associate",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    quote: "I couldn't believe my eyes when I saw the final layout of the room! They understood perfectly what I wanted in my room and brought my vision.",
    rating: 5
  },
  {
    name: "Natalia Cameron",
    role: "Co-manager",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    quote: "I love everything that put together for my living room! I just bought this house and only had a few items I wanted to keep. I am able to help me visualize the room!",
    rating: 5
  },
  {
    name: "Joel Elliott",
    role: "Co-manager associate",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    quote: "Greatest source for my living room and did such an amazing job. I also hired for my sister. It is going to be beautiful and amazing...",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-accent"></div>
            <p className="text-accent text-xs font-semibold tracking-widest uppercase">
              What People Say
            </p>
            <div className="w-8 h-[1px] bg-accent"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-outfit font-semibold">
            Words Of Our Clients
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-surface p-10 relative group"
            >
              {/* Quote Icon Background */}
              <FaQuoteRight className="absolute top-8 right-8 text-4xl text-white/5 group-hover:text-accent/20 transition-colors duration-300" />
              
              {/* Stars */}
              <div className="flex gap-1 text-accent text-sm mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-muted text-sm leading-relaxed mb-8 italic relative z-10 min-h-[80px]">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-surface shadow-sm"
                />
                <div>
                  <h4 className="text-white font-outfit font-medium text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-muted text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
