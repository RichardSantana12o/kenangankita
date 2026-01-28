"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function FirstMeet() {
  return (
    <section className="py-24 md:py-32 px-4 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-warm-cream text-soft-brown text-sm font-medium tracking-wide">
              <Calendar className="w-4 h-4" />
              Awal Mula
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-8">
            Hari Pertama Kita Bertemu
          </h2>

          <div className="prose prose-lg mx-auto text-text-muted font-sans leading-loose">
            <p className="mb-6">
              Itu adalah hari yang biasa, tapi melihat ke belakang,
              itulah awal dari segalanya.
            </p>
            <p className="text-xl md:text-2xl text-soft-brown italic font-serif">
              "Dari gift sederhana, kisah <span className="text-rose-pink">kita</span> dimulai."
            </p>
            <p className="mt-8">
              Tak satu pun dari kita tahu bahwa momen itu akan mengubah hidup kita selamanya.
              Tapi takdir punya cara indah untuk mempertemukan hati tepat pada waktunya.
            </p>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative blurry circle */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-love-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
    </section>
  );
}
