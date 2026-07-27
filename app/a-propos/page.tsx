"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Target,
  Users,
  BookOpen,
  Shield,
  Lightbulb,
  HandHeart,
  Globe,
  ArrowRight,
  Star,
} from "lucide-react";

const objectifs = [
  {
    icon: Target,
    color: "ofe-blue",
    title: "Lutte contre la misère",
    desc: "Aider à faire face aux multiples problèmes qu'engendre l'extrême pauvreté dans nos quartiers. Nous intervenons directement auprès des familles les plus vulnérables de Douala pour briser le cycle de la précarité.",
  },
  {
    icon: BookOpen,
    color: "ofe-pink",
    title: "Bien-être global",
    desc: "Contribuer au développement éducatif, sanitaire et social des orphelins et de leurs familles. Chaque enfant mérite un accès à l'éducation, aux soins médicaux et à un cadre de vie digne.",
  },
  {
    icon: Users,
    color: "ofe-blue",
    title: "Autonomisation",
    desc: "Accompagner les mères célibataires et les femmes pour la création d'activités génératrices de revenus. Nous croyons qu'une femme autonome est le premier rempart contre la pauvreté de ses enfants.",
  },
];

const valeurs = [
  {
    icon: Heart,
    title: "Amour du prochain",
    desc: "Toute notre action est guidée par un amour sincère et inconditionnel envers chaque personne que nous accompagnons.",
  },
  {
    icon: Shield,
    title: "Sans discrimination",
    desc: "Nous accueillons et aidons tout enfant, toute famille, sans distinction de religion, d'origine ethnique ou de genre.",
  },
  {
    icon: Lightbulb,
    title: "Innovation sociale",
    desc: "Le modèle de l'orphelinat ambulatoire est notre réponse créative à un problème structurel : maintenir l'enfant dans sa famille.",
  },
  {
    icon: HandHeart,
    title: "Transparence",
    desc: "100 % des dons collectés sont reversés directement aux bénéficiaires. Nos comptes sont ouverts à la vérification de tout donateur.",
  },
  {
    icon: Globe,
    title: "Ancrage local",
    desc: "Notre action est profondément enracinée dans les réalités des quartiers de Douala — Logbaba, Cité des Palmiers, et au-delà.",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "Malgré des ressources limitées, nous maintenons un standard élevé de qualité dans chaque distribution, chaque suivi, chaque contact.",
  },
];

const timeline = [
  {
    year: "2019",
    title: "Naissance d'OFE",
    desc: "Fondation d'Oasis Flamme d'Espérance par la Sœur Thérèse-Emmanuel AWANDA, en partenariat avec la Congrégation des Sœurs Servantes de Marie de Logbaba.",
  },
  {
    year: "2020",
    title: "Premiers kits scolaires",
    desc: "Lancement du programme « Éducation pour Tous » : distribution des premiers kits scolaires à plus de 120 enfants avant la rentrée scolaire.",
  },
  {
    year: "2021",
    title: "Aide alimentaire structurée",
    desc: "Mise en place du programme d'aide alimentaire régulière pour les familles en situation de précarité extrême dans nos quartiers d'intervention.",
  },
  {
    year: "2022",
    title: "Expansion de l'équipe",
    desc: "L'équipe s'étoffe avec l'arrivée de médecins, d'enseignants et de travailleurs sociaux bénévoles, portant l'impact à plus de 300 familles accompagnées.",
  },
  {
    year: "2023",
    title: "Programme femmes autonomes",
    desc: "Lancement du volet autonomisation : accompagnement de mères célibataires dans la création de petites activités génératrices de revenus.",
  },
  {
    year: "2024–2025",
    title: "800+ kits distribués",
    desc: "Franchissement du cap symbolique de 800 kits scolaires distribués et de 5 ans d'impact continu au service des communautés de Douala.",
  },
];

const team = [
  {
    name: "Sœur Thérèse-Emmanuel AWANDA",
    role: "Fondatrice & Directrice",
    desc: "Titulaire d'une maîtrise en psychologie clinique (Université Paris VIII), membre de la Congrégation des Sœurs Servantes de Marie. Grande militante contre le VIH/SIDA dès les années 90.",
    photo: "/photos/communaute-groupe-04.jpeg",
  },
  {
    name: "L'équipe médicale",
    role: "Santé & Bien-être",
    desc: "Des médecins et infirmiers bénévoles assurent les visites sanitaires régulières, la sensibilisation et le suivi de santé des enfants et des familles.",
    photo: "/photos/communaute-groupe-02.jpeg",
  },
  {
    name: "Les volontaires terrain",
    role: "9 permanents · 71 ponctuels",
    desc: "Banquiers, enseignants, étudiants, artisans — tous unis par un seul objectif : transformer des vies dans leurs propres quartiers.",
    photo: "/photos/communaute-groupe-05.jpeg",
  },
];

export default function APropos() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 md:py-36 bg-ofe-blue-deep overflow-hidden">
        <div className="absolute inset-0 z-0 flex justify-center items-center">
          <Image
            src="/photos/ma sœur.jpeg"
            alt="OFE Communauté"
            fill
            sizes="100vw"
            className="object-contain opacity-30 scale-75 md:scale-50 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ofe-blue-deep/80 to-ofe-blue-deep/95" />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-5 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              À propos de nous
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
              Notre Histoire,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #E91E8C, #FF6BC1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Notre Vision
              </span>
            </h1>
            <p className="text-white/85 text-xl max-w-2xl mx-auto leading-relaxed italic">
              « Être au service de tout l'Homme et de tout Homme »
            </p>
          </motion.div>
        </div>
      </section>

      {/* Orphelinat ambulatoire */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-label mb-4 block text-ofe-pink">
                Notre modèle
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark mb-6">
                Un modèle unique :{" "}
                <span className="text-gradient-ofe">
                  l'Orphelinat Ambulatoire
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5 text-lg">
                Oasis Flamme d'Espérance (OFE) n'est pas un orphelinat classique.
                Nous croyons fermement que la place d'un enfant est dans une
                famille, dans un contexte affectueux et familier. C'est pourquoi
                nous avons développé le concept d'
                <strong className="text-ofe-blue">orphelinat ambulatoire</strong>.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Les enfants que nous accompagnons — orphelins, enfants
                vulnérables — ne vivent pas dans un centre isolé. Ils sont
                maintenus en famille d'accueil (généralement leur parenté
                proche), et nous assurons conjointement leur suivi éducatif,
                sanitaire et alimentaire directement dans leur milieu naturel.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Ce modèle préserve le lien affectif, l'identité culturelle et la
                dignité de chaque enfant tout en lui garantissant un soutien
                concret et régulier de notre équipe de terrain.
              </p>
              <ul className="space-y-4">
                {[
                  "Maintien de l'enfant dans son environnement familial et culturel.",
                  "Prise en charge sans aucune discrimination (religion, origine, genre).",
                  "Soutien matériel, suivi éducatif et accompagnement psychologique régulier.",
                  "Coordination étroite avec les familles d'accueil et les partenaires locaux.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-ofe-pink flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/photos/mission-soeur-enfant.jpeg"
                alt="Sœur avec un enfant"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ofe-blue-deep/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nos grands objectifs */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-container-max mx-auto px-gutter">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-label justify-center mb-4">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              Ce que nous visons
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark mb-4">
              Nos grands objectifs
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Trois piliers fondamentaux guident chacune de nos actions sur le terrain.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {objectifs.map((obj, i) => {
              const Icon = obj.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.7 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                      obj.color === "ofe-pink"
                        ? "bg-ofe-pink-muted"
                        : "bg-ofe-blue-muted"
                    }`}
                  >
                    <Icon
                      className={`w-7 h-7 ${
                        obj.color === "ofe-pink" ? "text-ofe-pink" : "text-ofe-blue"
                      }`}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {obj.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{obj.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fondatrice & Équipe */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-container-max mx-auto px-gutter">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-label justify-center mb-4">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              Les visages d'OFE
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark mb-4">
              Notre équipe dévouée
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Des femmes et des hommes de cœur, animés par la même flamme :
              transformer des vies dans les quartiers de Douala.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                className="group rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ofe-blue-deep/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-ofe-pink text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {member.role}
                    </span>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Chiffres clés */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
            {[
              { value: "9", label: "Volontaires permanents", color: "text-ofe-blue" },
              { value: "71", label: "Contributeurs ponctuels", color: "text-ofe-pink" },
              { value: "800+", label: "Kits scolaires distribués", color: "text-ofe-blue" },
              { value: "5+", label: "Ans de terrain", color: "text-ofe-pink" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 rounded-2xl p-6 text-center border border-gray-100"
              >
                <p className={`text-4xl font-extrabold mb-1 ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Frise chronologique */}
      <section className="py-20 md:py-28 bg-ofe-blue-deep relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/photos/communaute-groupe-02.jpeg"
            alt="Fond"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-label justify-center mb-4 text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              Notre parcours
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              5 ans d'impact au quotidien
            </h2>
            <p className="text-white/75 max-w-2xl mx-auto text-lg">
              De nos débuts modestes à aujourd'hui, chaque étape témoigne d'un engagement
              inébranlable pour les plus vulnérables.
            </p>
          </motion.div>

          <div className="relative">
            {/* Ligne centrale desktop */}
            <div className="hidden md:block absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-white/20" />

            <div className="space-y-10 md:space-y-0">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 md:items-center ${
                    i % 2 === 0 ? "" : "md:direction-rtl"
                  } mb-8`}
                >
                  {/* Point central */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-ofe-pink border-4 border-ofe-blue-deep items-center justify-center z-10 top-1/2 -translate-y-1/2">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>

                  {i % 2 === 0 ? (
                    <>
                      <div className="md:text-right">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 md:mr-8">
                          <span className="text-ofe-pink font-extrabold text-2xl">
                            {item.year}
                          </span>
                          <h3 className="text-white font-bold text-lg mt-1 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-white/75 text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <div className="hidden md:block" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" />
                      <div>
                        <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 md:ml-8">
                          <span className="text-ofe-pink font-extrabold text-2xl">
                            {item.year}
                          </span>
                          <h3 className="text-white font-bold text-lg mt-1 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-white/75 text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-container-max mx-auto px-gutter">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-label justify-center mb-4">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
              Ce en quoi nous croyons
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark mb-4">
              Nos valeurs fondamentales
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Ces principes guident chacune de nos décisions, chacun de nos gestes sur le terrain.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {valeurs.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-ofe-blue-muted flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-ofe-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{val.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{val.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-container-max mx-auto px-gutter">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-ofe-blue-deep rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <Image
                src="/photos/mission-kits-01.jpeg"
                alt="Fond"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Rejoignez notre mission
              </h2>
              <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                Que vous souhaitiez faire un don, devenir bénévole ou simplement
                partager notre cause, chaque geste compte. Ensemble, allumons
                davantage de flammes d'espérance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/faire-un-don"
                  className="btn-primary py-4 px-10 text-base shadow-2xl shadow-ofe-pink/40"
                >
                  <Heart className="w-5 h-5 fill-current" />
                  Faire un don
                </Link>
                <Link
                  href="/devenir-volontaire"
                  className="inline-flex items-center gap-2 py-4 px-10 rounded-full border-2 border-white/40 text-white font-semibold hover:bg-white hover:text-ofe-blue transition-all text-base"
                >
                  Devenir bénévole
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
