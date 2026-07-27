"use client";
import { motion } from "framer-motion";
import { Heart, Shield, Cross } from "lucide-react";

const partners = [
  {
    name: "Sœurs Servantes de Marie",
    category: "Partenaire fondateur",
    description: "Congrégation religieuse partenaire depuis la création d'OFE, facilitant l'identification des familles dans le besoin.",
    icon: Cross,
    color: "ofe-blue",
  },
  {
    name: "Donateurs privés",
    category: "Soutien financier",
    description: "Particuliers généreux qui contribuent régulièrement à nos missions de terrain par leurs dons.",
    icon: Heart,
    color: "ofe-pink",
  },
  {
    name: "Bénévoles engagés",
    category: "Force vive",
    description: "Des femmes et des hommes qui donnent de leur temps et de leur énergie pour chaque mission.",
    icon: Shield,
    color: "ofe-blue",
  },
];

export default function Partners() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-container-max mx-auto px-gutter">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-label justify-center mb-4">
            <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            Nos partenaires
            <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ofe-blue-dark mb-4">
            Ensemble, on va plus loin
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Notre force vient de nos partenariats solides avec des institutions 
            partageant nos valeurs de solidarité et de dignité humaine.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {partners.map((partner, i) => {
            const Icon = partner.icon;
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-7 card-shadow text-center group hover:-translate-y-1 transition-transform"
              >
                <div className={`w-14 h-14 rounded-2xl bg-${partner.color === 'ofe-blue' ? 'ofe-blue-muted' : 'ofe-pink-muted'} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-7 h-7 text-${partner.color}`} />
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider text-${partner.color} mb-2 block`}>
                  {partner.category}
                </span>
                <h3 className="text-lg font-bold text-ofe-blue-dark mb-3">{partner.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{partner.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Devenez partenaire CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-ofe-blue-muted rounded-3xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-extrabold text-ofe-blue mb-4">
            Vous souhaitez devenir partenaire ?
          </h3>
          <p className="text-ofe-blue/70 mb-6 max-w-lg mx-auto">
            Entreprises, fondations, institutions — rejoignez notre réseau et 
            co-créez un impact durable au Cameroun.
          </p>
          <a href="/partenaires" className="btn-secondary">
            Devenir partenaire
          </a>
        </motion.div>
      </div>
    </section>
  );
}
