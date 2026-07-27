"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Target, Users, BookOpen } from "lucide-react";

export default function APropos() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 bg-ofe-blue-deep overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image src="/photos/communaute-groupe-01.jpeg" alt="OFE Communauté" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ofe-gradient" />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-label mb-4 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" /> À propos de nous <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              Notre Histoire, Notre Vision
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              &ldquo; Être au service de tout l&apos;Homme et de tout Homme &rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* Concept de l'orphelinat ambulatoire */}
      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-6">Un mod&egrave;le unique : L&apos;Orphelinat Ambulatoire</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Oasis Flamme d&apos;Espérance (OFE) n&apos;est pas un orphelinat classique. Nous croyons fermement que la place d&apos;un enfant est dans une famille, dans un contexte affectueux. C&apos;est pourquoi nous avons d&eacute;velopp&eacute; le concept d&apos;<strong>orphelinat ambulatoire</strong>.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Les enfants que nous accompagnons (orphelins, enfants vuln&eacute;rables) ne vivent pas dans un centre isol&eacute;. Ils sont plac&eacute;s en famille d&apos;accueil (g&eacute;n&eacute;ralement leur parent&eacute;), et nous assurons conjointement leur suivi &eacute;ducatif, sanitaire et alimentaire directement dans leur milieu naturel.
              </p>
              <ul className="space-y-4">
                {[
                  "Maintien de l'enfant dans son environnement familial et culturel.",
                  "Prise en charge sans aucune discrimination (religion, origine, genre).",
                  "Soutien mat&eacute;riel et accompagnement psychologique r&eacute;gulier."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-ofe-pink flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/photos/mission-soeur-enfant.jpeg" alt="Soeur avec un enfant" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fondatrice et &Eacute;quipe */}
      <section className="py-20 bg-ofe-cream">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-col-reverse lg:flex-row">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl lg:order-1 order-2">
              <Image src="/photos/communaute-groupe-04.jpeg" alt="L'équipe OFE" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:order-2 order-1">
              <span className="section-label mb-4 block text-ofe-pink">Notre &Eacute;quipe</span>
              <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-6">La S&oelig;ur AWANDA Th&eacute;r&egrave;se-Emmanuel</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Fondatrice du Centre OFE, la S&oelig;ur Th&eacute;r&egrave;se-Emmanuel appartient &agrave; la Congr&eacute;gation des S&oelig;urs Servantes de Marie de Logbaba. Titulaire d&apos;une ma&icirc;trise en psychologie clinique (Universit&eacute; Paris VIII), elle consacre son existence &agrave; aider les plus d&eacute;munis.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Fervente chr&eacute;tienne, elle a &eacute;t&eacute; une grande actrice de la lutte contre le VIH/SIDA d&egrave;s la fin des ann&eacute;es 90. Aujourd&apos;hui, elle supervise une &eacute;quipe d&eacute;vou&eacute;e compos&eacute;e de professionnels (m&eacute;decins, banquiers, enseignants, etc.) qui s&apos;investissent pour transformer des vies.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <p className="text-3xl font-extrabold text-ofe-blue mb-1">9</p>
                  <p className="text-sm text-gray-500">Volontaires permanents</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <p className="text-3xl font-extrabold text-ofe-pink mb-1">71</p>
                  <p className="text-sm text-gray-500">Contributeurs ponctuels</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Objectifs */}
      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-12">Nos grands objectifs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Lutte contre la mis&egrave;re", desc: "Aider &agrave; faire face aux multiples probl&egrave;mes qu'engendre l'extr&ecirc;me pauvret&eacute; dans nos quartiers." },
              { icon: BookOpen, title: "Bien-&ecirc;tre global", desc: "Contribuer au d&eacute;veloppement &eacute;ducatif, sanitaire et social des orphelins et de leurs familles." },
              { icon: Users, title: "Autonomisation", desc: "Accompagner les m&egrave;res c&eacute;libataires et les femmes pour la cr&eacute;ation d'activit&eacute;s g&eacute;n&eacute;ratrices de revenus." }
            ].map((obj, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 card-shadow">
                <div className="w-14 h-14 bg-ofe-blue-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <obj.icon className="w-7 h-7 text-ofe-blue" />
                </div>
                <h3 className="text-xl font-bold text-ofe-blue-dark mb-3">{obj.title}</h3>
                <p className="text-gray-600">{obj.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
