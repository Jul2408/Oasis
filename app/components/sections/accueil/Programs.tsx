"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Utensils, Users, ArrowRight } from "lucide-react";

const programs = [
  {
    icon: BookOpen,
    color: "ofe-blue",
    bg: "ofe-blue-muted",
    accentColor: "#1B2A8C",
    title: "Éducation pour Tous",
    description:
      "Distribution de kits scolaires complets (cahiers, stylos, calculatrices, sacs à dos) aux élèves des milieux défavorisés avant chaque rentrée scolaire.",
    photo: "/photos/mission-kits-table-02.jpeg",
    alt: "Distribution de fournitures scolaires",
    stat: "800+ kits",
    statLabel: "distribués",
    link: "/programmes",
  },
  {
    icon: Utensils,
    color: "ofe-pink",
    bg: "ofe-pink-muted",
    accentColor: "#E91E8C",
    title: "Aide Alimentaire",
    description:
      "Distribution de vivres essentiels (riz, savon, pâtes) aux familles en situation de précarité pour garantir leur sécurité nutritionnelle.",
    photo: "/photos/mission-vivres-spaghetti.jpeg",
    alt: "Distribution de vivres — OFE",
    stat: "300+",
    statLabel: "familles nourries",
    link: "/programmes",
  },
  {
    icon: Users,
    color: "ofe-blue",
    bg: "ofe-blue-muted",
    accentColor: "#1B2A8C",
    title: "Développement Communautaire",
    description:
      "Renforcement du lien social, soutien aux femmes et aux jeunes, et partenariat avec les congrégations religieuses pour un impact durable.",
    photo: "/photos/communaute-enfants-01.jpeg",
    alt: "Rassemblement communautaire OFE",
    stat: "5+",
    statLabel: "ans de terrain",
    link: "/programmes",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export default function Programs() {
  return (
    <section className="py-20 md:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label justify-center mb-4">
            <motion.span
              className="w-8 h-0.5 bg-ofe-pink inline-block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            />
            Nos programmes
            <motion.span
              className="w-8 h-0.5 bg-ofe-pink inline-block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark mb-4">
            Agir concrètement,{" "}
            <span className="text-gradient-ofe">là où c'est nécessaire</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Chaque programme est conçu pour répondre à un besoin urgent et créer un impact durable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{
                  y: -12,
                  boxShadow: `0 30px 60px rgba(0,0,0,0.15), 0 0 0 1px ${prog.accentColor}22`,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="group rounded-3xl overflow-hidden border border-gray-100 bg-white cursor-pointer"
                style={{ boxShadow: "0 4px 24px rgba(27,42,140,0.08)" }}
              >
                {/* Photo */}
                <div className="relative h-64 md:h-56 overflow-hidden">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Image
                      src={prog.photo}
                      alt={prog.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-[center_25%]"
                    />
                  </motion.div>
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ofe-blue-deep/90 via-ofe-blue-deep/30 to-transparent" />
                  {/* Shimmer on hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${prog.accentColor}33, transparent)`,
                    }}
                  />
                  {/* Stat badge */}
                  <motion.div
                    className="absolute bottom-4 left-4 bg-ofe-pink text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {prog.stat}{" "}
                    <span className="font-normal opacity-90">{prog.statLabel}</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white border-t-0">
                  <motion.div
                    className={`w-11 h-11 rounded-xl bg-${prog.bg} flex items-center justify-center mb-4`}
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon className={`w-5 h-5 text-${prog.color}`} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-ofe-blue transition-colors duration-300">
                    {prog.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {prog.description}
                  </p>
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                    <Link
                      href={prog.link}
                      className="inline-flex items-center gap-1.5 text-ofe-pink font-semibold text-sm hover:gap-3 transition-all duration-300"
                    >
                      En savoir plus{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </div>

                {/* Bottom accent bar */}
                <motion.div
                  className="h-0.5 mx-6 mb-6 rounded-full"
                  style={{ background: `${prog.accentColor}33` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
