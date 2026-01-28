"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const typingTexts = [
  "Untuk Cinta Jarak Jauh",
  "Selalu Abadi Selamanya",
  "Untuk Kisah Kita"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % typingTexts.length);
    }, 4000); // Change every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-warm-cream via-love-pink/20 to-warm-cream text-center px-4">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-love-pink/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-dusty-lavender/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.5,
          }}
          className="mb-8"
        >
          <Heart className="w-12 h-12 text-rose-pink fill-rose-pink/20" />
        </motion.div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-text-primary mb-6 tracking-tight">
          Kenangan <span className="text-rose-pink">Kita</span>
        </h1>

        <div className="h-8 md:h-10 mb-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={typingTexts[index]}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-lg md:text-2xl text-rose-pink italic"
            >
              {typingTexts[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-sans text-lg md:text-xl text-text-muted max-w-2xl font-light leading-relaxed"
        >
          Sebuah cerita yang dimulai dari hal sederhana… <br className="hidden md:block" />
          dan tumbuh menjadi sesuatu yang indah.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 animate-bounce"
      >
        <span className="text-text-muted text-sm font-light tracking-widest uppercase">
          Scroll untuk melihat kisah kami
        </span>
      </motion.div>
    </section>
  );
}
