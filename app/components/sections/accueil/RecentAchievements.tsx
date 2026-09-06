"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const achievements = [
  {
    date: "Rentrée 2026",
    location: "Douala, Cameroun",
    title: "Distribution de 800+ kits scolaires",
    description:
      "Cahiers, stylos, calculatrices, équerre, compas… Chaque enfant est reparti équipé pour sa rentrée. Une journée de joie et de solidarité dans les quartiers de Douala.",
    photo: "/photos/mission-kits-remise-fille.jpeg",
    tag: "Éducation",
    tagColor: "#1B2A8C",
    tagBg: "#E8ECFF",
    accent: "#1B2A8C",
  },
  {
    date: "Septembre 2026",
    location: "Douala, Cameroun",
    title: "Aide alimentaire pour 300 familles",
    description:
      "Distribution de vivres (riz, savon, pâtes alimentaires) aux familles les plus précaires, en partenariat avec les Sœurs Servantes de Marie.",
    photo: "/photos/mission-vivres-table.jpeg",
    tag: "Alimentation",
    tagColor: "#E91E8C",
    tagBg: "#FFE4F3",
    accent: "#E91E8C",
  },
  {
    date: "Septembre 2026",
    location: "Douala, Cameroun",
    title: "Rassemblement communautaire annuel",
    description:
      "Plus de 100 familles réunies pour célébrer un an d'actions solidaires, partager des témoignages et renforcer les liens entre bénévoles et bénéficiaires.",
    photo: "/photos/communaute-enfants-03.jpeg",
    tag: "Communauté",
    tagColor: "#1B2A8C",
    tagBg: "#E8ECFF",
    accent: "#1B2A8C",
  },
];

export default function RecentAchievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4"
        >
          <div>
            <span className="section-label mb-3 block">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              Nos dernières actions
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark">
              Ce que nous avons{" "}
              <span className="text-gradient-ofe">accompli ensemble</span>
            </h2>
          </div>
          <motion.div whileHover={{ scale: 1.04, x: 4 }} transition={{ duration: 0.2 }}>
            <Link href="/realisations" className="btn-outline-blue text-sm whitespace-nowrap">
              Voir toutes nos actions <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Timeline container */}
        <div ref={containerRef} className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-[22px] top-0 bottom-0 w-px bg-gray-100 hidden md:block overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-ofe-blue via-ofe-pink to-ofe-blue"
              style={{ height: lineH }}
            />
          </div>

          <div className="space-y-8">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex gap-6 items-start"
              >
                {/* Timeline dot */}
                <motion.div
                  className="relative flex-shrink-0 w-11 h-11 rounded-full border-2 border-white shadow-lg hidden md:flex items-center justify-center text-white font-bold text-sm z-10"
                  style={{ backgroundColor: item.accent }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: "backOut" }}
                  whileHover={{ scale: 1.2 }}
                >
                  {i + 1}
                  {/* Ring pulse */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `2px solid ${item.accent}` }}
                    animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                  />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -6,
                    boxShadow: `0 24px 48px ${item.accent}20`,
                    transition: { duration: 0.3 },
                  }}
                  className="flex-1 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-0 bg-gray-50 rounded-3xl overflow-hidden border border-gray-100"
                  style={{ boxShadow: "0 4px 24px rgba(27,42,140,0.08)" }}
                >
                  {/* Photo */}
                  <div className="relative h-64 md:h-auto min-h-[220px] overflow-hidden">
                    <motion.div
                      className="absolute inset-0"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                      <Image
                        src={item.photo}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 280px"
                        className="object-cover object-[center_22%]"
                      />
                    </motion.div>
                    {/* Color tint on hover */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                      style={{ background: `linear-gradient(135deg, ${item.accent}66, transparent)` }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-7 md:p-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ backgroundColor: item.tagBg, color: item.tagColor }}
                      >
                        {item.tag}
                      </span>
                      <span className="flex items-center gap-1 text-gray-400 text-xs">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1 text-gray-400 text-xs">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-ofe-blue-dark mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed">{item.description}</p>

                    {/* Accent bar */}
                    <motion.div
                      className="h-0.5 mt-6 rounded-full"
                      style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
