"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { articles } from "@/lib/data/articles";

export default function Actualites() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative bg-ofe-blue-deep py-20 overflow-hidden">
        <motion.div className="absolute inset-0 opacity-15" style={{ y: heroY }}>
          <Image src="/photos/mission-kits-table-02.jpeg" alt="" fill sizes="100vw" className="object-cover object-[center_25%]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ofe-blue-deep/95 to-ofe-blue/85" />
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-5 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" /> Actualités{" "}
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5 tracking-tight">
              Les dernières{" "}
              <span style={{ background: "linear-gradient(135deg,#E91E8C,#FF6BC1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                nouvelles
              </span>
            </h1>
            <p className="text-white/65 text-lg max-w-xl mx-auto">
              Suivez l'impact de nos actions sur le terrain.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-ofe-cream">
        <div className="max-w-container-max mx-auto px-gutter">
          {/* Featured article */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-ofe-pink mb-4">⭐ À la une</p>
            <motion.div
              whileHover={{ y: -6, boxShadow: "0 30px 60px rgba(27,42,140,0.18)" }}
              transition={{ duration: 0.3 }}
              className="group grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl overflow-hidden border border-gray-100"
              style={{ boxShadow: "0 8px 32px rgba(27,42,140,0.1)" }}
            >
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <motion.div className="absolute inset-0" whileHover={{ scale: 1.06 }} transition={{ duration: 0.6, ease: "easeOut" }}>
                  <Image src={featured.image} alt={featured.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-[center_22%]" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span className="absolute top-5 left-5 text-white text-xs font-bold px-3 py-1.5 rounded-full" style={{ backgroundColor: featured.categoryColor }}>
                  {featured.category}
                </span>
              </div>
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  {featured.date}
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-ofe-blue-dark mb-4 leading-tight group-hover:text-ofe-blue transition-colors duration-300">
                  {featured.title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-8">{featured.excerpt}</p>
                <Link href={`/actualites/${featured.slug}`} className="inline-flex items-center gap-2 text-ofe-pink font-bold hover:gap-3 transition-all duration-300">
                  Lire l'article <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {rest.map((article, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, boxShadow: "0 24px 48px rgba(27,42,140,0.14)", transition: { duration: 0.3 } }}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 flex flex-col"
                style={{ boxShadow: "0 4px 20px rgba(27,42,140,0.07)" }}
              >
                <div className="relative h-48 overflow-hidden flex-shrink-0">
                  <motion.div className="absolute inset-0" whileHover={{ scale: 1.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>
                    <Image src={article.image} alt={article.title} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover object-[center_22%]" />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <span className="absolute top-4 left-4 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm" style={{ backgroundColor: article.categoryColor }}>
                    {article.category}
                  </span>
                  <motion.div className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-4 h-4 text-ofe-blue" />
                  </motion.div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.date}
                  </div>
                  <h3 className="text-lg font-bold text-ofe-blue-dark mb-3 leading-snug group-hover:text-ofe-blue transition-colors duration-300 flex-grow">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{article.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <Link href={`/actualites/${article.slug}`} className="inline-flex items-center gap-1.5 text-ofe-pink font-semibold text-sm">
                      Lire la suite <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <motion.div
                      className="h-0.5 rounded-full"
                      style={{ backgroundColor: article.categoryColor, width: 0 }}
                      whileInView={{ width: 32 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
