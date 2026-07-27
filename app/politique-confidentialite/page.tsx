import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PolitiqueConfidentialite() {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-gutter">
        <Link href="/" className="inline-flex items-center gap-2 text-ofe-blue hover:text-ofe-pink mb-8 transition-colors font-semibold">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>
        
        <h1 className="text-4xl font-extrabold text-ofe-blue-dark mb-8">Politique de Confidentialité</h1>
        
        <div className="prose prose-lg max-w-none text-gray-600 prose-headings:text-ofe-blue-dark prose-a:text-ofe-pink">
          <p>
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
          </p>
          <p>
            L'ONG Oasis Flamme d'Espérance (ci-après "OFE", "nous", "notre" ou "nos") accorde une importance capitale à la protection de votre vie privée et de vos données personnelles. La présente politique de confidentialité explique comment nous collectons, utilisons, partageons et protégeons les informations que vous nous confiez via notre site internet.
          </p>

          <h2>1. Données collectées</h2>
          <p>
            Nous pouvons collecter des informations personnelles vous concernant lorsque vous :
          </p>
          <ul>
            <li>Faites un don via notre plateforme de paiement sécurisée (CinetPay).</li>
            <li>Remplissez le formulaire pour devenir bénévole.</li>
            <li>Nous contactez par email ou via le formulaire de contact.</li>
          </ul>
          <p>
            Ces données peuvent inclure votre nom, prénom, adresse e-mail, numéro de téléphone, ainsi que vos informations de transaction (traitées de manière sécurisée par notre prestataire de paiement).
          </p>

          <h2>2. Utilisation des données</h2>
          <p>
            Les informations que nous collectons sont utilisées exclusivement dans le cadre de nos activités associatives pour :
          </p>
          <ul>
            <li>Traiter vos dons et vous envoyer des reçus fiscaux (si applicable).</li>
            <li>Vous informer de nos activités, projets et campagnes.</li>
            <li>Traiter vos demandes de bénévolat.</li>
            <li>Améliorer le fonctionnement de notre site internet.</li>
          </ul>

          <h2>3. Partage des données</h2>
          <p>
            Nous ne vendons, n'échangeons ni ne louons vos données personnelles à des tiers. Vos données ne sont partagées qu'avec nos prestataires de services techniques strictement nécessaires au fonctionnement du site (par exemple, CinetPay pour le traitement des paiements), sous réserve de la signature d'accords de confidentialité stricts.
          </p>

          <h2>4. Sécurité des données</h2>
          <p>
            Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès, altération, divulgation ou destruction non autorisés.
          </p>

          <h2>5. Vos droits</h2>
          <p>
            Vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données personnelles. Pour exercer ces droits, vous pouvez nous contacter à l'adresse e-mail suivante : <strong>awan0321@yahoo.fr</strong>.
          </p>

          <h2>6. Modification de la politique</h2>
          <p>
            Nous nous réservons le droit de modifier la présente politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec la date de mise à jour.
          </p>
        </div>
      </div>
    </div>
  );
}
