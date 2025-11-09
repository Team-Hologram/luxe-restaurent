"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface QuickViewModalProps {
  dish: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({
  dish,
  isOpen,
  onClose,
}: QuickViewModalProps) {
  if (!dish) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="glass rounded-lg max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-charcoal/80 p-2 rounded-full hover:bg-charcoal transition-colors"
              >
                <X className="text-gold" size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative h-80 md:h-auto">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-8">
                  <span className="text-gold text-sm font-medium uppercase tracking-wider">
                    {dish.category}
                  </span>
                  <h3 className="text-4xl font-serif text-ivory mt-2 mb-4">
                    {dish.name}
                  </h3>
                  <p className="text-ivory/80 mb-6 leading-relaxed">
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gold">
                      {dish.price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gold text-charcoal px-6 py-3 rounded-full font-semibold hover:bg-gold-light transition-colors"
                      onClick={() => {
                        onClose();
                        window.location.href = "/booking";
                      }}
                    >
                      Reserve Table
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}