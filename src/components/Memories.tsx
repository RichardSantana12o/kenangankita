"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Music } from "lucide-react";

// Placeholder data for songs - User can edit these
const favoriteSongs = [
  { 
    title: "ILYSB", 
    artist: "LANY", 
    albumColor: "bg-rose-pink/20",
    albumCover: "/images/album1.jpg"
  },
  { 
    title: "Limbo", 
    artist: "keshi", 
    albumColor: "bg-dusty-lavender/20",
    albumCover: "/images/album2.jpg"
  },
  { 
    title: "bergema sampai selamanya", 
    artist: "Nadhif Basalamah", 
    albumColor: "bg-warm-cream",
    albumCover: "/images/album3.jpg"
  }
];

const memories = [
  {
    id: 1,
    title: "Bingkai Pertama",
    description: "Senyum malu-malu dan cangkir kopi yang tak pernah habis, menjadi saksi awal cerita kita.",
    color: "bg-rose-pink/20",
    image: "/images/kenangan1.jpg"
  },
  {
    id: 2,
    title: "Awal Cerita",
    description: "Satu bingkai sederhana, mengabadikan detik di mana segalanya bermula.",
    color: "bg-dusty-lavender/20",
    image: "/images/kenangan2.jpg"
  },
  {
    id: 3,
    title: "Penantian Berujung Temu",
    description: "Setelah dua tahun penantian, temu ini membuktikan bahwa rindu kita tak pernah sia-sia.",
    color: "bg-warm-cream",
    image: "/images/kenangan3.jpg"
  },
];

export default function Memories() {
  return (
    <section className="py-24 bg-warm-cream/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Favorite Songs Section */}
          <div className="mb-20">
             <div className="flex justify-center gap-2 mb-6">
               <div className="p-3 bg-white rounded-full shadow-sm">
                 <Music className="w-6 h-6 text-rose-pink" />
               </div>
             </div>
             <h3 className="font-serif text-3xl text-text-primary mb-10">Lagu Favorit Kita</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
               {favoriteSongs.map((song, idx) => (
                 <motion.div 
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-3xl shadow-sm border border-rose-pink/10 flex flex-col items-center gap-4 group"
                 >
                   {/* Album Art Container */}
                   <div className={`w-full aspect-square rounded-2xl ${song.albumColor} flex items-center justify-center mb-2 shadow-inner group-hover:shadow-md transition-shadow duration-300 relative overflow-hidden`}>
                     {song.albumCover ? (
                       <Image 
                         src={song.albumCover}
                         alt={`${song.title} Album Art`}
                         fill
                         className="object-cover"
                       />
                     ) : (
                       <>
                         <Music className="w-12 h-12 text-text-muted/20" />
                         {/* Overlay for "Album Art" text hint */}
                         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/5">
                            <span className="text-xs font-medium text-text-muted">Album Art</span>
                         </div>
                       </>
                     )}
                   </div>
                   
                   <div className="text-center">
                     <h4 className="font-serif text-xl text-text-primary font-medium mb-1">{song.title}</h4>
                     <p className="font-sans text-sm text-text-muted">{song.artist}</p>
                   </div>
                 </motion.div>
               ))}
             </div>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Momen Yang Selalu Kami Ingat
          </h2>
          <p className="font-sans text-text-muted max-w-2xl mx-auto">
            Setiap foto menyimpan kenangan, setiap kenangan menyimpan rasa,
            dan setiap rasa membawa kita semakin dekat.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div
                className={`aspect-[4/5] rounded-2xl ${memory.color} overflow-hidden relative shadow-sm hover:shadow-md transition-shadow duration-300`}
              >
                <Image 
                  src={memory.image}
                  alt={memory.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              
              <div className="mt-4 text-center">
                <h3 className="font-serif text-xl text-text-primary mb-1">
                  {memory.title}
                </h3>
                <p className="font-sans text-sm text-text-muted">
                  {memory.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
