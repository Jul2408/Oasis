"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, ArrowRight, BookOpen, Users, Sparkles } from "lucide-react";
import { useRef } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.8 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.4]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <Image
          src="/photos/communaute-groupe-01.jpeg"
          alt="Communauté OFE — Douala, Cameroun"
          fill
          sizes="100vw"
          className="object-cover object-center scale-110"
          priority
          quality={90}
        />
      </motion.div>

      {/* Multi-layer overlay */}
      <motion.div className="absolute inset-0 z-1" style={{ opacity: overlayOpacity }}>
        <div className="absolute inset-0 bg-gradient-to-b from-ofe-blue-deep/90 via-ofe-blue/70 to-ofe-blue-deep/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ofe-blue-deep/80 via-transparent to-ofe-pink/10" />
      </motion.div>

      {/* Animated particles */}
      <div className="absolute inset-0 z-2 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${4 + (i % 3) * 3}px`,
              height: `${4 + (i % 3) * 3}px`,
              left: `${10 + i * 11}%`,
              top: `${15 + (i % 4) * 18}%`,
              background: i % 2 === 0
                ? "rgba(233,30,140,0.6)"
                : "rgba(255,255,255,0.3)",
            }}
            animate={{
              y: [0, -60 - i * 10, -120 - i * 10],
              x: [0, (i % 2 === 0 ? 1 : -1) * (10 + i * 3)],
              opacity: [0.6, 0.3, 0],
              scale: [1, 1.2, 0.6],
            }}
            transition={{
              duration: 5 + i * 0.8,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Decorative animated rings */}
      <div className="absolute right-10 md:right-20 top-1/2 -translate-y-1/2 z-2 hidden lg:block pointer-events-none">
        {[280, 220, 160].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border"
            style={{
              width: size,
              height: size,
              top: "50%",
              left: "50%",
              x: "-50%",
              y: "-50%",
              borderColor: i === 0
                ? "rgba(233,30,140,0.3)"
                : i === 1
                ? "rgba(255,255,255,0.12)"
                : "rgba(233,30,140,0.15)",
            }}
            animate={{
              rotate: i % 2 === 0 ? [0, 360] : [360, 0],
              scale: [1, 1.04, 1],
            }}
            transition={{
              rotate: { duration: 20 + i * 8, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        ))}
        {/* Orbiting dot */}
        <motion.div
          className="absolute w-3 h-3 rounded-full bg-ofe-pink shadow-lg"
          style={{ top: "50%", left: "50%", x: "-50%", y: "-50%" }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="absolute w-3 h-3 rounded-full bg-ofe-pink"
            style={{ transform: "translateX(140px)" }}
          />
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-container-max mx-auto px-gutter py-32 w-full"
        style={{ y: textY }}
      >
        <motion.div
          className="max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 bg-ofe-pink/20 backdrop-blur-sm border border-ofe-pink/40 rounded-full px-4 py-2 mb-8"
              whileHover={{ scale: 1.05, borderColor: "rgba(233,30,140,0.8)" }}
              transition={{ duration: 0.2 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-ofe-pink"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <Sparkles className="w-3.5 h-3.5 text-ofe-pink" />
              <span className="text-white text-sm font-semibold tracking-wide uppercase">
                ONG basée à Douala, Cameroun
              </span>
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-8xl font-extrabold text-white leading-[1.05] mb-6 tracking-tight"
          >
            Allumer la{" "}
            <motion.span
              className="relative inline-block"
              animate={{
                textShadow: [
                  "0 0 0px rgba(233,30,140,0)",
                  "0 0 30px rgba(233,30,140,0.8)",
                  "0 0 0px rgba(233,30,140,0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background: "linear-gradient(135deg, #E91E8C, #FF6BC1, #E91E8C)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "gradientSpin 3s linear infinite",
              }}
            >
              Flamme
            </motion.span>
            <br />
            <span className="text-white">de l'Espoir</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl"
          >
            L'Oasis Flamme d'Espérance accompagne les enfants et familles vulnérables
            du Cameroun à travers l'éducation, l'alimentation et le développement communautaire.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="/faire-un-don"
                className="btn-primary text-base py-4 px-8 shadow-2xl shadow-ofe-pink/40 animate-pulse-glow"
              >
                <Heart className="w-5 h-5 fill-current" />
                Faire un don
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/a-propos" className="btn-outline text-base py-4 px-8">
                Découvrir notre mission
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <div className="flex flex-wrap gap-5 mt-14 pt-10 border-t border-white/15">
            {[
              { icon: Users, value: "500+", label: "Familles soutenues", color: "text-ofe-pink" },
              { icon: BookOpen, value: "800+", label: "Kits distribués", color: "text-white" },
              { icon: Heart, value: "5+", label: "Années d'engagement", color: "text-ofe-pink" },
            ].map(({ icon: Icon, value, label, color }, i) => (
              <motion.div
                key={label}
                custom={i}
                variants={statVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.08, y: -3 }}
                className="flex items-center gap-3 bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-3 cursor-default"
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <p className={`font-extrabold text-xl leading-none ${color}`}>{value}</p>
                  <p className="text-white/50 text-xs mt-0.5">{label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex flex-col items-center gap-2"
        style={{ x: "-50%" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-white/40 text-xs uppercase tracking-widest font-medium">Défiler</span>
        <motion.div
          className="w-[1px] h-10 bg-gradient-to-b from-white/50 via-ofe-pink/60 to-transparent"
          animate={{ scaleY: [1, 0.4, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
