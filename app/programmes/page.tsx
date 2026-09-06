"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Stethoscope, Briefcase, HandHeart, X } from "lucide-react";
import { useState } from "react";

const programmesData = [
  {
    id: "education",
    title: "Le Soutien Scolaire",
    icon: BookOpen,
    iconColor: "text-ofe-blue",
    iconBg: "bg-ofe-blue-muted",
    shortDesc: "Oasis Flamme d'Espérance distribue chaque année plus de 800 kits scolaires, mais notre engagement va plus loin. Des membres de l'association dispensent des cours gratuitement aux enfants deux fois par semaine.",
    fullDesc: (
      <>
        <p className="mb-4">
          Oasis Flamme d'Espérance distribue chaque année plus de 800 kits scolaires, mais notre engagement va plus loin. Des membres de l'association dispensent des <strong>cours gratuitement aux enfants deux fois par semaine</strong> (mercredi et samedi après-midi).
        </p>
        <p className="mb-4">
          Les enseignants sont de jeunes professionnels (médecins, banquiers, ingénieurs) qui consacrent du temps à leurs petits frères. Grâce à ces révisions et préparations aux examens, notre taux de réussite aux examens officiels atteint <strong>77%</strong> ! Nous avons aujourd'hui la fierté d'accompagner des étudiants jusqu'en Licence et Master (Université de Douala, ESSEC, etc.).
        </p>
        <p>
          Nos distributions de kits couvrent également les zones reculées où les fournitures scolaires manquent cruellement, permettant ainsi à des centaines d'enfants d'aborder la rentrée avec sérénité et le matériel nécessaire.
        </p>
      </>
    ),
    image: "/photos/mission-kits-remise-fille.jpeg"
  },
  {
    id: "sante",
    title: "Santé & Nutrition",
    icon: Stethoscope,
    iconColor: "text-ofe-pink",
    iconBg: "bg-ofe-pink-muted",
    shortDesc: "Un enfant ne peut pas apprendre le ventre vide ou en étant malade. Nous assurons un contrôle sanitaire de premier niveau grâce à notre équipe de médecins.",
    fullDesc: (
      <>
        <p className="mb-4">
          Un enfant ne peut pas apprendre le ventre vide ou en étant malade. Nous assurons un contrôle sanitaire de premier niveau grâce à notre équipe de médecins généralistes et spécialistes (pédiatrie, ophtalmologie, dermatologie).
        </p>
        <p className="mb-4">
          Nous organisons également le suivi des vaccins, le dépistage pour les mères (cancer du sein), et nous fournissons un soutien nutritionnel d'urgence avec la distribution de denrées alimentaires (riz, savon, pâtes) aux familles qui en manquent cruellement.
        </p>
        <p>
          Les campagnes de santé gratuites permettent de traiter des maladies courantes telles que le paludisme, les infections respiratoires et les maladies de la peau, tout en sensibilisant les familles à l'hygiène de base.
        </p>
      </>
    ),
    image: "/photos/mission-vivres-table.jpeg"
  },
  {
    id: "autonomisation",
    title: "\"For Ladies\" (Autonomisation)",
    icon: Briefcase,
    iconColor: "text-ofe-blue",
    iconBg: "bg-ofe-blue-muted",
    shortDesc: "Notre démarche vise à associer les mères à l'éducation de leurs enfants. Nous accompagnons les femmes désœuvrées pour les aider à créer une activité génératrice de revenus.",
    fullDesc: (
      <>
        <p className="mb-4">
          Notre démarche vise à associer les mères à l'éducation de leurs enfants. Nous accompagnons les femmes désœuvrées, les veuves, et les mères célibataires en situation d'extrême précarité pour les aider à créer une activité génératrice de revenus (couture, coiffure, restauration).
        </p>
        <p>
          En fournissant un fonds de roulement de départ et des conseils en gestion, nous permettons à ces femmes de devenir financièrement indépendantes, ce qui a un impact direct et positif sur les conditions de vie et la scolarité de leurs enfants.
        </p>
      </>
    ),
    image: "/photos/communaute-enfants-02.jpeg"
  },
  {
    id: "sensibilisation",
    title: "Sensibilisation & Volontariat",
    icon: HandHeart,
    iconColor: "text-ofe-pink",
    iconBg: "bg-ofe-pink-muted",
    shortDesc: "Nous initions des actions ciblées dans les milieux jeunes : lutte contre l'insalubrité, la drogue, prévention des MST, et orientation scolaire.",
    fullDesc: (
      <>
        <p className="mb-4">
          Nous initions des actions ciblées dans les milieux jeunes : lutte contre l'insalubrité, la drogue, prévention des MST, et orientation scolaire. Des sessions de mentoring et de développement personnel sont régulièrement animées par nos volontaires permanents.
        </p>
        <p>
          Nos volontaires, véritables piliers de l'association, descendent sur le terrain pour nettoyer les quartiers, sensibiliser les jeunes aux dangers des addictions et offrir des repères aux adolescents en quête de modèles positifs.
        </p>
      </>
    ),
    image: "/photos/communaute-enfants-01.jpeg"
  }
];

export default function Programmes() {
  const [selectedProgramme, setSelectedProgramme] = useState<typeof programmesData[0] | null>(null);

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 bg-ofe-blue-deep overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image 
            src="/photos/mission-kits-table-03.jpeg" 
            alt="Programmes OFE" 
            fill 
            sizes="(max-width: 768px) 100vw, 100vw"
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-ofe-gradient" />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-label mb-4 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" /> Nos Programmes <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              Des actions concrètes pour transformer des vies
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Programme: Education */}
      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-ofe-blue-muted rounded-2xl flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-ofe-blue" />
              </div>
              <h2 className="text-3xl font-extrabold text-ofe-blue-dark">Le Soutien Scolaire</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Oasis Flamme d'Espérance distribue chaque année plus de 800 kits scolaires, mais notre engagement va plus loin. Des membres de l'association dispensent des <strong>cours gratuitement aux enfants deux fois par semaine</strong>.
            </p>
            <button 
              onClick={() => setSelectedProgramme(programmesData[0])}
              className="text-ofe-blue font-bold hover:underline"
            >
              Voir les détails &rarr;
            </button>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="/photos/mission-kits-remise-fille.jpeg" 
              alt="Enfant étudiant" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
            />
          </motion.div>
        </div>
      </section>

      {/* Programme: Santé */}
      <section className="py-20 bg-ofe-cream">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-col-reverse lg:flex-row">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl lg:order-1 order-2">
            <Image 
              src="/photos/mission-vivres-table.jpeg" 
              alt="Soin de santé" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:order-2 order-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-ofe-pink-muted rounded-2xl flex items-center justify-center">
                <Stethoscope className="w-7 h-7 text-ofe-pink" />
              </div>
              <h2 className="text-3xl font-extrabold text-ofe-blue-dark">Santé & Nutrition</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Un enfant ne peut pas apprendre le ventre vide ou en étant malade. Nous assurons un contrôle sanitaire de premier niveau grâce à notre équipe de médecins généralistes et spécialistes.
            </p>
            <button 
              onClick={() => setSelectedProgramme(programmesData[1])}
              className="text-ofe-pink font-bold hover:underline"
            >
              Voir les détails &rarr;
            </button>
          </motion.div>
        </div>
      </section>

      {/* Programme: Autonomisation & Volontariat */}
      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 card-shadow flex flex-col items-start">
              <div className="w-14 h-14 bg-ofe-blue-muted rounded-2xl flex items-center justify-center mb-6">
                <Briefcase className="w-7 h-7 text-ofe-blue" />
              </div>
              <h3 className="text-2xl font-bold text-ofe-blue-dark mb-4">&quot;For Ladies&quot; (Autonomisation)</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                Notre démarche vise à associer les mères à l'éducation de leurs enfants. Nous accompagnons les femmes désœuvrées pour les aider à créer une activité génératrice de revenus.
              </p>
              <button 
                onClick={() => setSelectedProgramme(programmesData[2])}
                className="text-ofe-blue font-bold hover:underline mt-auto"
              >
                Voir les détails &rarr;
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 card-shadow flex flex-col items-start">
              <div className="w-14 h-14 bg-ofe-pink-muted rounded-2xl flex items-center justify-center mb-6">
                <HandHeart className="w-7 h-7 text-ofe-pink" />
              </div>
              <h3 className="text-2xl font-bold text-ofe-blue-dark mb-4">Sensibilisation & Volontariat</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                Nous initions des actions ciblées dans les milieux jeunes : lutte contre l'insalubrité, la drogue, prévention des MST, et orientation scolaire.
              </p>
              <button 
                onClick={() => setSelectedProgramme(programmesData[3])}
                className="text-ofe-pink font-bold hover:underline mt-auto"
              >
                Voir les détails &rarr;
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal / Dialog */}
      <AnimatePresence>
        {selectedProgramme && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
              onClick={() => setSelectedProgramme(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProgramme(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 hover:bg-white hover:text-red-500 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-full md:w-2/5 relative h-64 md:h-auto hidden md:block">
                <Image 
                  src={selectedProgramme.image} 
                  alt={selectedProgramme.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover" 
                />
              </div>

              <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 ${selectedProgramme.iconBg} rounded-2xl flex items-center justify-center shrink-0`}>
                    <selectedProgramme.icon className={`w-7 h-7 ${selectedProgramme.iconColor}`} />
                  </div>
                  <h3 className="text-3xl font-extrabold text-ofe-blue-dark leading-tight">{selectedProgramme.title}</h3>
                </div>
                
                <div className="md:hidden relative w-full h-48 mb-6 rounded-2xl overflow-hidden">
                  <Image 
                    src={selectedProgramme.image} 
                    alt={selectedProgramme.title} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover" 
                  />
                </div>

                <div className="prose prose-lg text-gray-600 prose-p:leading-relaxed">
                  {selectedProgramme.fullDesc}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
