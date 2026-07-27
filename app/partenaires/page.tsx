"use client";

import { motion } from "framer-motion";
import { Handshake } from "lucide-react";

export default function Partenaires() {
  return (
    <>
      <section className="bg-ofe-blue py-16">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Nos Partenaires
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Seul on va plus vite, ensemble on va plus loin.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <div className="w-16 h-16 bg-ofe-blue-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <Handshake className="w-8 h-8 text-ofe-blue" />
          </div>
          <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-6">Merci &agrave; ceux qui nous font confiance</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Depuis notre cr&eacute;ation, plusieurs entreprises m&eacute;c&egrave;nes et institutions nous ont fait confiance pour mener &agrave; bien notre mission aupr&egrave;s des enfants (SCB Cameroun, Access Bank, Bollor&eacute;).
          </p>
          
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-ofe-blue-dark mb-4">Devenez Partenaire Entreprise</h3>
            <p className="text-gray-600 mb-8">
              Associez l'image de votre entreprise &agrave; une cause noble et transparente. Que ce soit par le m&eacute;c&eacute;nat de comp&eacute;tences, le don financier ou le don en nature, votre soutien est vital.
            </p>
            <a href="/contact" className="inline-block bg-ofe-pink text-white font-bold px-8 py-4 rounded-full hover:bg-ofe-pink-dark transition-colors">
              Discutons d'un partenariat
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
