"use client";

import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const images = [
  { src: "/photos/mission-kits-remise-fille.jpeg", alt: "Remise de cahiers à une élève", desc: "Chaque enfant repart avec des cahiers, stylos et le matériel pour aborder la rentrée sereinement." },
  { src: "/photos/mission-kits-remise-jeune.jpeg", alt: "Un jeune chargé de son kit scolaire", desc: "Calculatrices, cahiers et sets de maths : un kit complet, remis en main propre." },
  { src: "/photos/mission-kits-table-02.jpeg", alt: "Fournitures prêtes pour les élèves", desc: "Tables dressées de cahiers, stylos et calculatrices, devant les enfants réunis pour la distribution." },
  { src: "/photos/mission-kits-table-01.jpeg", alt: "Kits scolaires assemblés", desc: "Crayons, stylos, sets de maths, ardoises et cahiers : tout le matériel nécessaire, prêt à être remis." },
  { src: "/photos/mission-kits-table-03.jpeg", alt: "Distribution en salle de classe", desc: "Une salle remplie d'élèves, des tables de fournitures : le moment clé de la rentrée solidaire." },
  { src: "/photos/mission-vivres-spaghetti.jpeg", alt: "Vivres préparés pour les familles", desc: "Paquets de pâtes alignés pour une distribution alimentaire aux foyers les plus précaires." },
  { src: "/photos/mission-vivres-table.jpeg", alt: "Aide alimentaire communautaire", desc: "Spaghettis, snacks et sacs de vivres : un soutien concret pour les familles en difficulté." },
  { src: "/photos/communaute-enfants-03.jpeg", alt: "Les enfants réunis après la mission", desc: "Des dizaines d'enfants et de bénévoles réunis : le visage de notre action à Douala." },
  { src: "/photos/communaute-enfants-01.jpeg", alt: "Photo de groupe de la communauté", desc: "Bénéficiaires et bénévoles, ensemble devant le lieu de la mission." },
  { src: "/photos/communaute-enfants-02.jpeg", alt: "Rassemblement des jeunes", desc: "Une communauté unie autour des enfants, au cœur de nos réalisations." },
];

const stats = [
  { value: "8.6M+", label: "FCFA Collectés", color: "#1B2A8C" },
  { value: "17", label: "Campagnes Réussies", color: "#E91E8C" },
  { value: "70+", label: "Enfants par an", color: "#1B2A8C" },
  { value: "77%", label: "Réussite Scolaire", color: "#E91E8C" },
];

export default function Realisations() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const next = (e: React.MouseEvent) => { e.stopPropagation(); setSelectedIndex(i => i !== null ? (i + 1) % images.length : 0); };
  const prev = (e: React.MouseEvent) => { e.stopPropagation(); setSelectedIndex(i => i !== null ? (i - 1 + images.length) % images.length : 0); };

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative bg-ofe-blue-deep py-24 overflow-hidden">
        <motion.div className="absolute inset-0 opacity-15" style={{ y: heroY }}>
          <Image src="/photos/communaute-enfants-03.jpeg" alt="" fill sizes="100vw" className="object-cover scale-110" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ofe-blue-deep/90 to-ofe-blue/80" />

        {/* Animated rings */}
        {[200, 300, 400].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-ofe-pink/10"
            style={{ width: size, height: size, top: "50%", right: "10%", x: "50%", y: "-50%" }}
            animate={{ rotate: i % 2 === 0 ? [0, 360] : [360, 0], scale: [1, 1.05, 1] }}
            transition={{ rotate: { duration: 20 + i * 5, repeat: Infinity, ease: "linear" }, scale: { duration: 4 + i, repeat: Infinity } }}
          />
        ))}

        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-5 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" /> Nos Réalisations <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Nos Réalisations &{" "}
              <span style={{ background: "linear-gradient(135deg,#E91E8C,#FF6BC1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Galerie
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Depuis notre création, grâce à vous, nous avons pu distribuer la joie et l'espoir à des centaines de familles à Douala.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, boxShadow: `0 16px 40px ${s.color}22` }}
                className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 cursor-default"
              >
                <motion.p
                  className="text-4xl font-extrabold mb-2"
                  style={{ color: s.color }}
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 200 }}
                >
                  {s.value}
                </motion.p>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-ofe-cream">
        <div className="max-w-container-max mx-auto px-gutter">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl font-extrabold text-ofe-blue-dark mb-12 text-center"
          >
            En images : La Rentrée &{" "}
            <span className="text-gradient-ofe">La Solidarité</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {images.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 3) * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.02, y: -6, boxShadow: "0 24px 48px rgba(27,42,140,0.18)" }}
                className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => setSelectedIndex(idx)}
                style={{ boxShadow: "0 4px 20px rgba(27,42,140,0.1)" }}
              >
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width:640px) 100vw,(max-width:768px) 50vw,33vw" className="object-cover" />
                </motion.div>

                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-ofe-blue-deep/0 group-hover:bg-ofe-blue-deep/55 transition-colors duration-400 flex items-center justify-center"
                >
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center gap-2"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1 }}
                  >
                    <ZoomIn className="w-8 h-8 text-white" />
                    <p className="text-white text-xs font-semibold text-center px-4 leading-tight">{img.alt}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl cursor-pointer"
              onClick={() => setSelectedIndex(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-6xl flex flex-col gap-4"
            >
              {/* Close */}
              <motion.button
                onClick={() => setSelectedIndex(null)}
                whileHover={{ scale: 1.1, backgroundColor: "white" }}
                whileTap={{ scale: 0.9 }}
                className="absolute -top-14 right-0 w-11 h-11 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Image */}
              <div className="relative w-full h-[65vh] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedIndex}
                    className="absolute inset-0"
                    initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image src={images[selectedIndex].src} alt={images[selectedIndex].alt} fill sizes="100vw" className="object-contain" priority />
                  </motion.div>
                </AnimatePresence>

                {/* Nav buttons */}
                <motion.button onClick={prev} whileHover={{ scale: 1.1, x: -3 }} whileTap={{ scale: 0.9 }} className="absolute left-2 z-20 w-12 h-12 bg-black/50 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-ofe-pink hover:border-ofe-pink transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <motion.button onClick={next} whileHover={{ scale: 1.1, x: 3 }} whileTap={{ scale: 0.9 }} className="absolute right-2 z-20 w-12 h-12 bg-black/50 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-ofe-pink hover:border-ofe-pink transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Caption */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center"
                >
                  <h3 className="text-xl font-bold text-white mb-1">{images[selectedIndex].alt}</h3>
                  <p className="text-gray-400 text-sm">{images[selectedIndex].desc}</p>
                  <p className="text-gray-600 text-xs mt-2">{selectedIndex + 1} / {images.length}</p>
                </motion.div>
              </AnimatePresence>

              {/* Thumbnail strip */}
              <div className="flex justify-center gap-2 overflow-x-auto py-2">
                {images.map((img, i) => (
                  <motion.button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setSelectedIndex(i); }}
                    animate={{ opacity: i === selectedIndex ? 1 : 0.35, scale: i === selectedIndex ? 1.08 : 1 }}
                    whileHover={{ opacity: 1, scale: 1.05 }}
                    className="relative w-14 h-10 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors"
                    style={{ borderColor: i === selectedIndex ? "#E91E8C" : "transparent" }}
                  >
                    <Image src={img.src} alt={img.alt} fill sizes="56px" className="object-cover" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
