"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const photos = [
  { src: "/photos/mission-kits-remise-fille.jpeg", alt: "Remise de cahiers à une élève", rowSpan: true },
  { src: "/photos/mission-kits-table-01.jpeg", alt: "Kits scolaires prêts à distribuer" },
  { src: "/photos/mission-kits-remise-jeune.jpeg", alt: "Un jeune avec son kit complet" },
  { src: "/photos/communaute-enfants-02.jpeg", alt: "La communauté réunie" },
  { src: "/photos/mission-vivres-spaghetti.jpeg", alt: "Vivres prêts pour les familles" },
  { src: "/photos/mission-kits-table-03.jpeg", alt: "Distribution en classe" },
];

export default function ImpactStories() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const gridY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section className="py-20 md:py-28 bg-ofe-cream overflow-hidden">
      <div ref={ref} className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-4 block">
              <motion.span
                className="w-8 h-0.5 bg-ofe-pink inline-block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              />
              Histoires d'impact
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark leading-tight mb-6">
              Chaque enfant est une{" "}
              <span className="text-gradient-ofe">flamme</span>{" "}
              à protéger
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Derrière chaque statistique, il y a un visage, une famille, une histoire.
              Nos bénévoles se déplacent directement dans les quartiers pour remettre
              les kits scolaires aux enfants et s'assurer qu'aucun ne commence
              l'année sans le matériel nécessaire.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              Les Sœurs Servantes de Marie, partenaires de longue date,
              nous aident à identifier les familles dans le besoin et à
              assurer une distribution équitable et digne.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {[
                { value: "100%", label: "des kits remis directement aux enfants", bg: "bg-ofe-blue" },
                { value: "0 FCFA", label: "de frais administratifs cachés", bg: "bg-ofe-pink" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: "backOut" }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className={`${stat.bg} text-white rounded-2xl p-5 flex-1 shadow-lg`}
                >
                  <motion.p
                    className="text-3xl font-extrabold"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-white/75 text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Photo mosaic with parallax */}
          <motion.div
            style={{ y: gridY }}
            className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[160px] sm:auto-rows-[180px] md:h-[480px] md:auto-rows-[minmax(0,1fr)]"
          >
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ scale: 1.03, zIndex: 10 }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer ${photo.rowSpan ? "row-span-2" : ""}`}
                style={{ boxShadow: "0 8px 24px rgba(27,42,140,0.12)" }}
              >
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 50vw, 200px"
                  />
                </motion.div>

                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-ofe-blue-deep/70 via-transparent to-transparent opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                />

                {/* Caption on hover */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-3 translate-y-full"
                  whileHover={{ translateY: "0%" }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <p className="text-white text-xs font-medium leading-tight">{photo.alt}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
