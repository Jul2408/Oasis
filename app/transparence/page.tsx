"use client";

import { motion } from "framer-motion";
import { PieChart, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";

export default function Transparence() {
  return (
    <>
      <section className="bg-ofe-blue py-16">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Transparence
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            100% de vos dons vont directement au profit de l'enfant et de sa famille.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-extrabold text-ofe-blue-dark mb-6">Un engagement sans failles</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Chez Oasis Flamme d'Esp&eacute;rance, la transparence financi&egrave;re est notre r&egrave;gle d'or. Nous fonctionnons gr&acirc;ce &agrave; l'engagement de nos 9 volontaires permanents et de nos contributeurs, ce qui nous permet de r&eacute;duire nos frais de fonctionnement quasiment &agrave; z&eacute;ro.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Aucun frais administratif pr&eacute;lev&eacute; sur les dons.</span>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Publication de bilans financiers d&eacute;taill&eacute;s pour nos parrains.</span>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">Achats justifi&eacute;s avec factures pour chaque kit scolaire ou denr&eacute;e.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
            <h3 className="text-2xl font-bold text-ofe-blue-dark mb-8 text-center">R&eacute;partition des Fonds (2023)</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                  <span>Education (Soutien & Kits)</span>
                  <span>55%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-ofe-blue h-3 rounded-full" style={{ width: '55%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                  <span>Aide Alimentaire & Sant&eacute;</span>
                  <span>35%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-ofe-pink h-3 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                  <span>Autonomisation ("For Ladies")</span>
                  <span>10%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: '10%' }}></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
