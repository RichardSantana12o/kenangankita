"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Music } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
        {/* Hidden Audio Element */}
        <audio ref={audioRef} loop>
            {/* User needs to add "song.mp3" to public folder */}
            <source src="/song.mp3" type="audio/mpeg" />
        </audio>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-warm-cream/50 p-8 md:p-12 rounded-3xl border border-love-pink/20 shadow-sm"
        >
          <div className="flex justify-center mb-6">
            <div className={`p-4 rounded-full bg-white shadow-sm ${isPlaying ? 'animate-spin-slow' : ''}`}>
              <Music className="w-8 h-8 text-rose-pink" />
            </div>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-2">
            Lagu Kita
          </h2>
          
          <p className="font-sans text-text-muted mb-8 italic">
            "Lagu ini mengingatkan kita pada tawa, momen tenang,
            dan segala yang kita rasakan saat bersama."
          </p>

          <button
            onClick={togglePlay}
            className="inline-flex items-center gap-3 px-8 py-3 bg-rose-pink text-white rounded-full hover:bg-rose-pink/90 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-rose-pink/20"
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5" fill="currentColor" />
                <span>Jeda Musik</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5" fill="currentColor" />
                <span>Putar Lagu Kita</span>
              </>
            )}
          </button>
        </motion.div>
      </div>

      <style jsx>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
