"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/data/articles";

export default function News() {
  // Only show the 3 most recent or featured news on homepage
  const news = articles.slice(0, 3);
  return (
    <section className="py-20 md:py-28 bg-ofe-cream overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4"
        >
          <div>
            <span className="section-label mb-3 block">
              <motion.span
                className="w-8 h-0.5 bg-ofe-pink inline-block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              />
              Actualités
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark">
              Les dernières nouvelles{" "}
              <span className="text-gradient-ofe">d'OFE</span>
            </h2>
          </div>
          <motion.div whileHover={{ scale: 1.04, x: 4 }} transition={{ duration: 0.2 }}>
            <Link href="/actualites" className="btn-outline-blue text-sm whitespace-nowrap">
              Toutes les actualités <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {news.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -10,
                boxShadow: "0 30px 60px rgba(27,42,140,0.15)",
                transition: { duration: 0.3 },
              }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 flex flex-col"
              style={{ boxShadow: "0 4px 24px rgba(27,42,140,0.07)" }}
            >
              {/* Photo */}
              <div className="relative h-52 overflow-hidden flex-shrink-0">
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[center_22%]"
                  />
                </motion.div>

                {/* Dark gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Category pill */}
                <motion.div
                  className="absolute top-4 left-4"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <span
                    className="text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm"
                    style={{ backgroundColor: item.categoryColor }}
                  >
                    {item.category}
                  </span>
                </motion.div>

                {/* Arrow icon */}
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ scale: 1.2 }}
                >
                  <ArrowUpRight className="w-4 h-4 text-ofe-blue" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </div>
                <h3 className="text-lg font-bold text-ofe-blue-dark mb-3 leading-snug group-hover:text-ofe-blue transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-grow">
                  {item.excerpt}
                </p>

                {/* Bottom bar */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <Link
                    href={`/actualites/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-ofe-pink font-semibold text-sm group-hover:gap-2.5 transition-all duration-300"
                  >
                    Lire la suite <ArrowRight className="w-4 h-4" />
                  </Link>
                  {/* Progress line */}
                  <motion.div
                    className="h-0.5 rounded-full"
                    style={{ backgroundColor: item.categoryColor, width: 0 }}
                    whileInView={{ width: 40 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
