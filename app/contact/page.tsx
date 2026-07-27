"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <>
      <section className="bg-ofe-blue py-16">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Contactez-nous
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Une question ? Une envie d'aider ? Nous sommes \u00e0 votre \u00e9coute.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-8">Informations de contact</h2>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-ofe-blue-muted rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-ofe-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ofe-blue-dark mb-2">Notre adresse</h3>
                  <p className="text-gray-600">BP : 12 913 Douala \u2013 Cameroun<br />Logbaba, Congr&eacute;gation des S&oelig;urs servantes de Marie de Douala.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-ofe-pink-muted rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-ofe-pink" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ofe-blue-dark mb-2">Email</h3>
                  <p className="text-gray-600">awan0321@yahoo.fr</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ofe-blue-dark mb-2">T&eacute;l&eacute;phone / WhatsApp</h3>
                  <p className="text-gray-600">Sur demande pour les dons (Contactez-nous par email).</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl">
            <h3 className="text-2xl font-bold text-ofe-blue-dark mb-6 flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-ofe-pink" /> Envoyez un message
            </h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Votre Nom</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Sujet</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-ofe-pink focus:border-ofe-pink outline-none transition-all"></textarea>
              </div>
              <button type="button" className="w-full bg-ofe-blue text-white font-bold py-4 rounded-xl hover:bg-ofe-blue-dark transition-colors shadow-lg">
                Envoyer le message
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
