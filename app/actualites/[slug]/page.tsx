"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Calendar, Share2 } from "lucide-react";
import { articles } from "@/lib/data/articles";
import { useRef, use } from "react";

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const article = articles.find((a) => a.slug === resolvedParams.slug);

  if (!article) {
    notFound();
  }

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <article className="bg-white min-h-screen pb-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[60vh] md:h-[70vh] min-h-[400px] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="100vw"
            className="object-cover object-[center_22%]"
            priority
          />
        </motion.div>
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-ofe-blue-deep via-ofe-blue-deep/60 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-container-max mx-auto px-gutter w-full pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <Link href="/actualites" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Retour aux actualités
              </Link>
              
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm" style={{ backgroundColor: article.categoryColor }}>
                  {article.category}
                </span>
                <span className="flex items-center gap-1.5 text-white/80 text-sm">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div className="max-w-container-max mx-auto px-gutter py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Main Article Body */}
          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="prose prose-lg md:prose-xl max-w-none text-gray-600 prose-headings:text-ofe-blue-dark prose-headings:font-extrabold prose-a:text-ofe-pink hover:prose-a:text-ofe-pink-dark prose-strong:text-ofe-blue-dark prose-blockquote:border-l-4 prose-blockquote:border-ofe-pink prose-blockquote:bg-ofe-pink/5 prose-blockquote:px-6 prose-blockquote:py-2 prose-blockquote:rounded-r-lg prose-blockquote:italic"
              dangerouslySetInnerHTML={{ __html: article.content.replace(/\n\n/g, "<br/><br/>").replace(/### (.*)/g, "<h3>$1</h3>").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/> "(.*?)"( - .*)?/g, "<blockquote><p>\"$1\"$2</p></blockquote>").replace(/- (.*)/g, "<li>$1</li>").replace(/<\/li><br\/><li>/g, "</li><li>") }}
            />
            
            {/* Share Buttons */}
            <div className="mt-16 pt-8 border-t border-gray-100">
              <h3 className="font-bold text-ofe-blue-dark mb-4 flex items-center gap-2">
                <Share2 className="w-5 h-5" /> Partager cet article
              </h3>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.46V12H10V9.5c0-2.5 1.5-3.87 3.75-3.87 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 3H13v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
                </button>
                <button className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center hover:bg-sky-600 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                </button>
                <button className="w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center hover:bg-blue-900 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-28 bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-ofe-blue-dark mb-6 border-b border-gray-200 pb-4">
                Articles récents
              </h3>
              <div className="space-y-6">
                {articles.filter(a => a.slug !== article.slug).slice(0, 3).map(a => (
                  <Link key={a.slug} href={`/actualites/${a.slug}`} className="group block">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden relative flex-shrink-0">
                        <Image src={a.image} alt={a.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div>
                        <p className="text-xs text-ofe-pink font-bold mb-1">{a.category}</p>
                        <h4 className="font-bold text-ofe-blue-dark text-sm leading-tight group-hover:text-ofe-blue transition-colors line-clamp-2">
                          {a.title}
                        </h4>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-xl font-bold text-ofe-blue-dark mb-4">
                  Soutenez notre action
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Vous aimez ce que nous faisons ? Aidez-nous à aller plus loin en faisant un don.
                </p>
                <Link href="/faire-un-don" className="btn-primary w-full py-3 text-sm">
                  Faire un don
                </Link>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </article>
  );
}
