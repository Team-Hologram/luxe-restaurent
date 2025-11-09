"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SIGNATURE_DISHES } from "@/lib/constants";
import QuickViewModal from "./QuickViewModal";

export default function Dishes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [selectedDish, setSelectedDish] = useState<any>(null);

  return (
    <section ref={sectionRef} className="py-28 bg-gradient-luxury">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-gold mb-6 text-glow">
            Signature Dishes
          </h2>
          <p className="text-xl text-ivory/80 max-w-2xl mx-auto">
            Masterfully crafted creations that define our culinary excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SIGNATURE_DISHES.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setSelectedDish(dish)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-gold text-sm font-medium">
                    {dish.category}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-ivory mb-2 group-hover:text-gold transition-colors">
                {dish.name}
              </h3>
              <p className="text-gold text-xl font-semibold">{dish.price}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="/menu"
            className="inline-block glass px-8 py-4 rounded-full font-semibold text-lg text-ivory hover:bg-gold/20 transition-colors"
          >
            View Full Menu
          </a>
        </motion.div>
      </div>

      <QuickViewModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </section>
  );
}