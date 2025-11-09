"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MENU_ITEMS } from "@/lib/constants";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(28, 28, 28, 0)", "rgba(28, 28, 28, 0.95)"]
  );

  const headerPadding = useTransform(
    scrollY,
    [0, 100],
    ["1.5rem", "1rem"]
  );

  const borderOpacity = useTransform(
    scrollY,
    [0, 100],
    [0, 0.1]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Indicator - Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-maroon via-gold to-gold-light origin-left z-[60]"
        style={{
          scaleX: scrollYProgress,
          boxShadow: isScrolled ? '0 0 10px rgba(212, 175, 55, 0.5)' : 'none',
        }}
        transition={{ duration: 0.1 }}
      />

      <motion.header
        style={{
          backgroundColor: headerBg,
          paddingTop: headerPadding,
          paddingBottom: headerPadding,
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-xl shadow-lg' : ''
          }`}
      >
        <motion.div
          style={{
            borderBottomColor: useTransform(
              borderOpacity,
              (value) => `rgba(212, 175, 55, ${value})`
            )
          }}
          className=""
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/">
                <motion.h1
                  className="text-3xl font-serif text-gold text-glow cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  LUXE
                </motion.h1>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                {MENU_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-medium transition-all duration-300 relative group ${isScrolled
                        ? 'text-ivory hover:text-gold'
                        : 'text-ivory/90 hover:text-gold'
                      }`}
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                ))}
                <Link href="/booking">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${isScrolled
                        ? 'bg-gold text-charcoal hover:bg-gold-light shadow-lg'
                        : 'bg-gold/90 text-charcoal hover:bg-gold'
                      }`}
                  >
                    Book Now
                  </motion.button>
                </Link>
              </nav>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-gold z-50 relative"
                aria-label="Toggle menu"
              >
                <motion.div
                  animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isOpen ? <X size={28} /> : <Menu size={28} />}
                </motion.div>
              </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden pt-6 pb-4 flex flex-col gap-4"
              >
                {MENU_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className="text-ivory hover:text-gold transition-colors duration-300 text-lg block"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: MENU_ITEMS.length * 0.1 }}
                >
                  <Link href="/booking" onClick={() => setIsOpen(false)}>
                    <button className="bg-gold text-charcoal px-6 py-2 rounded-full font-semibold w-full hover:bg-gold-light transition-colors">
                      Book Now
                    </button>
                  </Link>
                </motion.div>
              </motion.nav>
            )}
          </div>
        </motion.div>
      </motion.header>

      {/* Close mobile menu when clicking outside */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}