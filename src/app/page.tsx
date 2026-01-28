"use client";

import Hero from "@/components/Hero";
import FirstMeet from "@/components/FirstMeet";
import Memories from "@/components/Memories";
import AudioPlayer from "@/components/AudioPlayer";
import LoveLetter from "@/components/LoveLetter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-warm-cream">
      <Hero />
      <FirstMeet />
      <Memories />
      <AudioPlayer />
      <LoveLetter />
      <Footer />
    </main>
  );
}
