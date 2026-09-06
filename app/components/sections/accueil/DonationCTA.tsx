"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";

const amounts = [
  { value: "5 000", label: "1 kit scolaire", desc: "Cahiers, stylos et matériel", color: "#1B2A8C" },
  { value: "25 000", label: "5 kits", desc: "Pour toute une classe", color: "#E91E8C" },
  { value: "50 000", label: "Panier vivres", desc: "Riz, pâtes, savon", color: "#1B2A8C" },
  { value: "100 000", label: "10 familles", desc: "Kits + alimentation", color: "#E91E8C" },
];

export default function DonationCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute -inset-10 z-0" style={{ y: bgY }}>
        <Image
          src="/photos/communaute-enfants-01.jpeg"
          alt="Communauté OFE"
          fill
          sizes="100vw"
          className="object-cover object-[center_20%]"
          quality={80}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-1 bg-ofe-blue-deep/60" />
      <div className="absolute inset-0 z-1 bg-gradient-to-r from-ofe-blue-deep via-ofe-blue-deep/95 to-ofe-blue-deep/80" />
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-ofe-blue-deep/90 to-transparent" />

      {/* Animated glow orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(233,30,140,0.15) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.3, 1], x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(27,42,140,0.3) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.4, 1], x: [0, -15, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-ofe-pink/40"
            style={{
              width: 3 + (i % 3),
              height: 3 + (i % 3),
              left: `${15 + i * 14}%`,
              bottom: "20%",
            }}
            animate={{ y: [-20, -120], opacity: [0.6, 0], scale: [1, 0.5] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="section-label mb-4 block text-ofe-pink"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              Agir maintenant
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              Votre don allume{" "}
              <motion.span
                style={{
                  background: "linear-gradient(135deg, #E91E8C, #FF6BC1, #E91E8C)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "gradientSpin 3s linear infinite",
                }}
              >
                une flamme
              </motion.span>{" "}
              dans une vie
            </h2>

            <p className="text-white/90 text-lg leading-relaxed mb-8">
              Chaque franc compte. Ensemble, nous pouvons équiper plus d'enfants,
              nourrir plus de familles et bâtir un avenir meilleur pour les communautés
              de Douala et au-delà.
            </p>

            <div className="flex items-center gap-3 text-white/80 text-sm mb-10">
              <Sparkles className="w-4 h-4 text-ofe-pink" />
              <span>100% des dons vont directement aux bénéficiaires</span>
            </div>

            <motion.div
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              <Link href="/faire-un-don" className="btn-primary text-base py-4 px-10 shadow-2xl shadow-ofe-pink/40 animate-pulse-glow">
                <Heart className="w-5 h-5 fill-current" />
                Faire un don maintenant
              </Link>
            </motion.div>
          </motion.div>

          {/* Amount cards */}
          <motion.div
            initial={{ opacity: 0, x: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-white/80 text-sm uppercase tracking-wider mb-5 font-semibold">
              Ce que votre don représente :
            </p>
            <div className="grid grid-cols-2 gap-4">
              {amounts.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(255,255,255,0.18)",
                    borderColor: `${a.color}88`,
                    y: -4,
                    transition: { duration: 0.2 },
                  }}
                  className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 cursor-pointer"
                >
                  <p className="font-extrabold text-xl mb-1" style={{ color: a.color === "#E91E8C" ? "#FF6BC1" : "#9AA8FF" }}>
                    {a.value}{" "}
                    <span className="text-xs font-normal text-white/60">FCFA</span>
                  </p>
                  <p className="text-white font-semibold text-sm">{a.label}</p>
                  <p className="text-white/75 text-xs mt-1">{a.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
              <Link
                href="/faire-un-don"
                className="flex items-center gap-2 text-white/80 hover:text-white text-sm mt-6 transition-colors group"
              >
                Choisir un autre montant
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
