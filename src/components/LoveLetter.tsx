"use client";

import { motion } from "framer-motion";

export default function LoveLetter() {
  return (
    <section className="py-24 px-4 bg-warm-cream flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-2xl w-full bg-white p-8 md:p-16 shadow-xl shadow-soft-brown/5 relative"
        style={{
          backgroundImage: "repeating-linear-gradient(#fff, #fff 29px, #f0f0f0 30px)",
        }}
      >
        {/* Paper visual elements */}
        <div className="absolute top-0 left-0 w-full h-full border-t-8 border-rose-pink/10 pointer-events-none" />
        
        <h2 className="font-serif text-3xl text-center text-text-primary mb-12">
          Surat Dari Hatiku
        </h2>

        <div className="font-serif text-lg md:text-xl text-text-primary leading-loose space-y-6">
          <p>
            Untuk Aura tersayang,
          </p>
          <p>
            Terima kasih telah menjadi tempat ternyamanku, orang favoritku, dan anugerah terbesarku.
            Aku bersyukur untuk setiap hari bersamamu. Kamu telah membawa begitu banyak cahaya
            ke dalam duniaku dengan cara yang tak pernah kubayangkan.
          </p>
          <p>
            Ke mana pun hidup membawa kita, aku berjanji untuk selalu ada di sisimu,
            mendukungmu, menjagamu, dan mencintaimu.
          </p>
          <p className="mt-12 text-right">
            Selalu milikmu,
            <br />
            <span className="text-rose-pink font-bold">Richard</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
