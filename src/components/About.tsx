"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="py-28 bg-charcoal relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-maroon rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=1000&fit=crop"
              alt="Restaurant Interior"
              className="rounded-lg shadow-2xl"
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2
              variants={itemVariants}
              className="text-5xl md:text-6xl font-serif text-gold mb-6 text-glow"
            >
              Our Story
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-lg text-ivory/80 mb-6 leading-relaxed"
            >
              Established in the heart of the city, LUXE represents the pinnacle
              of fine dining excellence. Our journey began with a simple vision:
              to create an extraordinary culinary experience that transcends the
              ordinary.
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              className="text-lg text-ivory/80 mb-6 leading-relaxed"
            >
              Led by our award-winning chef, every dish is crafted with passion,
              precision, and the finest ingredients sourced from around the
              world. Our commitment to excellence extends beyond the plate to
              every aspect of your dining experience.
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              className="text-lg text-ivory/80 mb-8 leading-relaxed"
            >
              From our intimate ambiance to our impeccable service, we invite you
              to indulge in a celebration of flavors, artistry, and refined
              luxury.
            </motion.p>
            
            <motion.a
              variants={itemVariants}
              href="/menu"
              className="inline-block bg-gold text-charcoal px-8 py-3 rounded-full font-semibold hover:bg-gold-light transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Discover Our Menu
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}