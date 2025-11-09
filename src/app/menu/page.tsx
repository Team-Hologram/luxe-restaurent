"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FULL_MENU } from "@/lib/constants";
import QuickViewModal from "@/components/QuickViewModal";

type Category = keyof typeof FULL_MENU;

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("starters");
  const [selectedDish, setSelectedDish] = useState<any>(null);

  const categories: { key: Category; label: string }[] = [
    { key: "starters", label: "Starters" },
    { key: "mains", label: "Main Courses" },
    { key: "desserts", label: "Desserts" },
    { key: "drinks", label: "Beverages" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gradient-luxury">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-serif text-gold mb-6 text-glow">
            Our Menu
          </h1>
          <p className="text-xl text-ivory/80 max-w-2xl mx-auto">
            Crafted with passion, served with excellence
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === key
                  ? "bg-gold text-charcoal"
                  : "glass text-ivory hover:bg-gold/20"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {FULL_MENU[activeCategory].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-lg hover:bg-maroon/30 transition-all duration-300 cursor-pointer group"
                onClick={() => setSelectedDish({ ...item, category: activeCategory })}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-serif text-gold group-hover:text-glow transition-all">
                    {item.name}
                  </h3>
                  <span className="text-xl text-gold font-semibold">
                    {item.price}
                  </span>
                </div>
                <p className="text-ivory/70">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <QuickViewModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}