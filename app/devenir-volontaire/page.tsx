"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, BookOpen, HandHeart, Briefcase } from "lucide-react";

export default function DevenirVolontaire() {
  return (
    <>
      <section className="relative py-24 bg-ofe-blue-deep overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image src="/photos/communaute-enfants-02.jpeg" alt="&Eacute;quipe Volontaires" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ofe-gradient" />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-label mb-4 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" /> Rejoignez-nous <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              Mettez votre talent au service de l&apos;espoir
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Oasis Flamme d&apos;Esp&eacute;rance est anim&eacute;e par des m&eacute;decins, banquiers, enseignants et &eacute;tudiants qui consacrent leur temps libre aux enfants.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-12">Comment pouvez-vous aider ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: "Enseignants", desc: "Aidez au soutien scolaire les mercredis et samedis apr&egrave;s-midi." },
              { icon: HandHeart, title: "Mentors", desc: "Partagez votre exp&eacute;rience lors de nos journ&eacute;es d&apos;orientation." },
              { icon: Users, title: "Logistique", desc: "Aidez-nous &agrave; organiser nos colonies de vacances et distributions." },
              { icon: Briefcase, title: "Pros", desc: "Comptables, m&eacute;decins, d&eacute;veloppeurs : vos comp&eacute;tences nous sont pr&eacute;cieuses." }
            ].map((role, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-ofe-blue-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <role.icon className="w-6 h-6 text-ofe-blue" />
                </div>
                <h3 className="text-xl font-bold text-ofe-blue-dark mb-2">{role.title}</h3>
                <p className="text-gray-600 text-sm">{role.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ofe-cream">
        <div className="max-w-3xl mx-auto px-gutter">
          <div className="bg-white p-10 rounded-3xl shadow-xl">
            <h3 className="text-3xl font-extrabold text-ofe-blue-dark mb-2 text-center">Formulaire de Volontariat</h3>
            <p className="text-gray-600 text-center mb-8">Remplissez ce formulaire et notre &eacute;quipe vous contactera tr&egrave;s vite.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Pr&eacute;nom & Nom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" placeholder="Jean Dupont" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">T&eacute;l&eacute;phone / WhatsApp</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" placeholder="+237 ..." />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Votre profession / Domaine d&apos;expertise</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" placeholder="Ex: Enseignant, M&eacute;decin, Etudiant..." />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Comment souhaitez-vous nous aider ?</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" placeholder="Dites-nous ce qui vous motive..."></textarea>
              </div>
              
              <button type="button" className="w-full bg-ofe-pink text-white font-bold py-4 rounded-xl hover:bg-ofe-pink-dark transition-colors shadow-lg shadow-ofe-pink/30">
                Envoyer ma candidature
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
