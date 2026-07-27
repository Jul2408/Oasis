"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-ofe-gradient" />

        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mb-4 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              À propos de nous
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              Notre Histoire, Notre Vision
            </h1>

            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              « Être au service de tout l'Homme et de tout Homme »
            </p>
          </motion.div>
        </div>
      </section>


{/* Concept de l'orphelinat ambulatoire */}
<section className="py-20 bg-white">
  <div className="max-w-container-max mx-auto px-gutter">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >

        <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-6">
          Un modèle unique : l'Orphelinat Ambulatoire
        </h2>

        <p className="text-gray-600 leading-relaxed mb-4">
          Oasis Flamme d'Espérance (OFE) n'est pas un orphelinat classique.
          Nous croyons profondément que la place d'un enfant est avant tout
          dans un environnement familial stable, affectueux et protecteur.
          C'est pourquoi nous avons développé le concept d'
          <strong>orphelinat ambulatoire</strong>.
        </p>

        <p className="text-gray-600 leading-relaxed mb-6">
          Les enfants que nous accompagnons (orphelins et enfants vulnérables)
          ne vivent pas dans un centre isolé. Ils restent dans leur milieu
          familial, généralement auprès de proches ou de familles d'accueil,
          tandis que nous assurons leur accompagnement éducatif, sanitaire,
          alimentaire et social.
        </p>

        <ul className="space-y-4">
          {[
            "Maintenir l'enfant dans son environnement familial et culturel.",
            "Garantir une prise en charge sans aucune discrimination liée à la religion, l'origine ou le genre.",
            "Apporter un soutien matériel et un accompagnement psychologique régulier."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-ofe-pink flex-shrink-0 mt-1" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>

      </motion.div>


      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
      >
        <Image
          src="/photos/mission-soeur-enfant.jpeg"
          alt="Sœur accompagnant un enfant"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </motion.div>

    </div>
  </div>
</section>


{/* Fondatrice et Équipe */}
<section className="py-20 bg-ofe-cream">

  <div className="max-w-container-max mx-auto px-gutter">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"
      >

        <Image
          src="/photos/ma sœur.jpeg"
          alt="L'équipe OFE"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />

      </motion.div>


      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        <span className="section-label mb-4 block text-ofe-pink">
          Notre Équipe
        </span>


        <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-6">
          Sœur AWANDA Thérèse-Emmanuel
        </h2>


        <p className="text-gray-600 leading-relaxed mb-4">
          Fondatrice du Centre Oasis Flamme d'Espérance (OFE), Sœur
          Thérèse-Emmanuel appartient à la Congrégation des Sœurs Servantes
          de Marie de Logbaba. Titulaire d'une maîtrise en psychologie clinique
          obtenue à l'Université Paris VIII, elle consacre son parcours à
          l'accompagnement des personnes les plus vulnérables.
        </p>


        <p className="text-gray-600 leading-relaxed mb-8">
          Engagée depuis plusieurs années dans les actions sociales, elle a
          notamment participé à la lutte contre le VIH/SIDA dès la fin des
          années 90. Aujourd'hui, elle dirige une équipe composée de
          professionnels et de bénévoles (médecins, enseignants, banquiers,
          accompagnateurs sociaux...) qui œuvrent chaque jour pour transformer
          des vies.
        </p>


        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-3xl font-extrabold text-ofe-blue mb-1">
              9
            </p>
            <p className="text-sm text-gray-500">
              Volontaires permanents
            </p>
          </div>


          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-3xl font-extrabold text-ofe-pink mb-1">
              71
            </p>
            <p className="text-sm text-gray-500">
              Contributeurs ponctuels
            </p>
          </div>

        </div>

      </motion.div>

    </div>

  </div>

</section>
