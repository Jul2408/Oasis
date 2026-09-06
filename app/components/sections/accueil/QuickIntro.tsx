"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import { useRef } from "react";

const textVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const lineVariant = {
  hidden: { opacity: 0, x: -30, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function QuickIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const floatY = useTransform(scrollYProgress, [0, 1], ["10px", "-10px"]);

  return (
    <section className="py-20 md:py-28 bg-ofe-cream overflow-hidden">
      <div ref={ref} className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side with parallax */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative pt-8 pb-12 md:pt-6 md:pb-10"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-ofe-blue/20 aspect-[4/3]"
              style={{ y: imageY }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src="/photos/mission-kits-table-02.jpeg"
                alt="Distribution de kits scolaires — OFE Douala"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_30%] md:object-center"
                quality={85}
              />
              {/* Overlay shimmer */}
              <div className="absolute inset-0 bg-gradient-to-t from-ofe-blue-deep/60 to-transparent" />
              <motion.div
                className="absolute inset-0 shimmer opacity-30"
                animate={{ opacity: [0.1, 0.35, 0.1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-semibold text-sm drop-shadow-md">
                  📍 Distribution de kits scolaires — Douala, Cameroun
                </p>
              </div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              style={{ y: floatY }}
              className="absolute -top-3 right-2 md:-top-5 md:-right-8 bg-gradient-to-br from-ofe-pink to-ofe-pink-dark text-white rounded-2xl p-3 md:p-4 shadow-xl shadow-ofe-pink/40 animate-pulse-glow"
              initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Flame className="w-6 h-6 mb-1" />
              <p className="font-bold text-xl leading-none">OFE</p>
              <p className="text-xs text-white/80 mt-0.5">depuis 2019</p>
            </motion.div>

            {/* Second image floating with parallax */}
            <motion.div
              style={{ y: floatY }}
              className="absolute -bottom-4 right-2 md:-bottom-8 md:-right-8 w-28 h-24 md:w-48 md:h-36 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.06, rotate: -2 }}
            >
              <Image
                src="/photos/mission-kits-remise-fille.jpeg"
                alt="Enfant et sœur de Marie — OFE"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Glow orb in background */}
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-ofe-pink/10 rounded-full blur-3xl pointer-events-none" />
          </motion.div>

          {/* Text side */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.span variants={lineVariant} className="section-label mb-4 block">
              <motion.span
                className="w-8 h-0.5 bg-ofe-pink inline-block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              Qui sommes-nous
            </motion.span>

            <motion.h2
              variants={lineVariant}
              className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark leading-tight mb-6"
            >
              Une flamme allumée pour{" "}
              <span className="text-gradient-ofe">ceux qui en ont le plus besoin</span>
            </motion.h2>

            <motion.p variants={lineVariant} className="text-gray-600 leading-relaxed mb-4">
              L'Oasis Flamme d'Espérance est une organisation non gouvernementale
              fondée par des femmes et hommes convaincus qu'un geste de solidarité peut
              changer une vie. Basée à <strong className="text-ofe-blue">Douala, Cameroun</strong>,
              nous agissons directement sur le terrain.
            </motion.p>

            <motion.p variants={lineVariant} className="text-gray-600 leading-relaxed mb-8">
              En partenariat avec les Sœurs Servantes de Marie et nos généreux donateurs,
              nous distribuons des kits scolaires, des vivres et offrons un soutien éducatif
              aux enfants et familles les plus vulnérables.
            </motion.p>

            {/* Values pills */}
            <motion.div variants={lineVariant} className="flex flex-wrap gap-2 mb-8">
              {["Éducation", "Solidarité", "Protection de l'enfance", "Dignité", "Espoir"].map((v, i) => (
                <motion.span
                  key={v}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.3, ease: "backOut" }}
                  whileHover={{ scale: 1.08, backgroundColor: "#1B2A8C", color: "#fff" }}
                  className="px-3 py-1.5 bg-ofe-blue-muted text-ofe-blue text-sm font-semibold rounded-full cursor-default transition-colors duration-200"
                >
                  {v}
                </motion.span>
              ))}
            </motion.div>

            <motion.div variants={lineVariant}>
              <motion.div
                whileHover={{ scale: 1.04, x: 4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                <Link href="/a-propos" className="btn-secondary inline-flex items-center gap-2">
                  Notre histoire complète
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
