"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Marie-Claire N.",
    role: "Mère de famille, bénéficiaire",
    quote:
      "Grâce à OFE, mes trois enfants ont pu commencer l'année scolaire avec tout le matériel nécessaire. Je n'aurais jamais pu m'en sortir seule. Que Dieu bénisse tous les bénévoles !",
    initials: "MC",
    color: "#1B2A8C",
    bg: "from-ofe-blue to-ofe-blue-light",
  },
  {
    name: "Sœur Agnès",
    role: "Servante de Marie, Partenaire OFE",
    quote:
      "Cette organisation travaille avec un cœur immense. Chaque enfant est traité avec dignité et amour. Notre collaboration avec OFE est une grâce pour notre communauté.",
    initials: "SA",
    color: "#E91E8C",
    bg: "from-ofe-pink to-ofe-pink-light",
  },
  {
    name: "Emmanuel K.",
    role: "Bénévole OFE depuis 2021",
    quote:
      "Voir le sourire d'un enfant qui reçoit ses cahiers pour la rentrée — ça n'a pas de prix. C'est pour ça que je reviens chaque année. OFE, c'est une famille.",
    initials: "EK",
    color: "#1B2A8C",
    bg: "from-ofe-blue to-ofe-blue-light",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="py-20 md:py-28 bg-ofe-blue-deep overflow-hidden relative">
      {/* Animated background orbs */}
      {[
        { size: 400, top: "-15%", right: "-8%", color: "rgba(233,30,140,0.08)" },
        { size: 300, bottom: "-10%", left: "-6%", color: "rgba(27,42,140,0.3)" },
        { size: 200, top: "40%", left: "30%", color: "rgba(233,30,140,0.04)" },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            bottom: orb.bottom,
            left: orb.left,
            right: orb.right,
            background: orb.color,
            filter: "blur(60px)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label justify-center mb-4 text-ofe-pink">
            <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            Témoignages
            <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ils témoignent de notre impact
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Les vraies histoires, racontées par ceux qui vivent l'OFE de l'intérieur.
          </p>
        </motion.div>

        {/* Featured testimonial */}
        <div className="max-w-3xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-white/6 backdrop-blur-md border border-white/12 rounded-3xl p-10 text-center"
            >
              {/* Giant quote mark */}
              <Quote
                className="w-14 h-14 mx-auto mb-6 opacity-20"
                style={{ color: t.color }}
              />

              <motion.p
                className="text-white/90 text-lg md:text-xl leading-relaxed italic mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                &ldquo;{t.quote}&rdquo;
              </motion.p>

              <div className="flex items-center justify-center gap-4">
                <motion.div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, ease: "backOut" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {t.initials}
                </motion.div>
                <div className="text-left">
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-white/50 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-ofe-pink hover:border-ofe-pink transition-colors duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActive(i)}
                  animate={{ width: i === active ? 24 : 8, backgroundColor: i === active ? "#E91E8C" : "rgba(255,255,255,0.3)" }}
                  transition={{ duration: 0.3 }}
                  className="h-2 rounded-full"
                />
              ))}
            </div>

            <motion.button
              onClick={() => setActive((active + 1) % testimonials.length)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-ofe-pink hover:border-ofe-pink transition-colors duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Mini thumbnails */}
        <div className="flex justify-center gap-4">
          {testimonials.map((item, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              animate={{ opacity: i === active ? 1 : 0.4, scale: i === active ? 1.08 : 1 }}
              transition={{ duration: 0.3 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              className="bg-white/8 border border-white/10 rounded-2xl px-5 py-3 text-left"
            >
              <p className="text-white font-semibold text-xs">{item.name}</p>
              <p className="text-white/40 text-xs">{item.role}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
