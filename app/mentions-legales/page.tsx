import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function MentionsLegales() {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-gutter">
        <Link href="/" className="inline-flex items-center gap-2 text-ofe-blue hover:text-ofe-pink mb-8 transition-colors font-semibold">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>
        
        <h1 className="text-4xl font-extrabold text-ofe-blue-dark mb-8">Mentions Légales</h1>
        
        <div className="prose prose-lg max-w-none text-gray-600 prose-headings:text-ofe-blue-dark prose-a:text-ofe-pink">
          <p>
            Conformément aux dispositions de la législation en vigueur, nous portons à la connaissance des utilisateurs et visiteurs du site Oasis Flamme d'Espérance les informations suivantes :
          </p>

          <h2>1. Éditeur du site</h2>
          <p>
            Le site <strong>Oasis Flamme d'Espérance</strong> (ci-après le "Site") est édité par l'Organisation Non Gouvernementale Oasis Flamme d'Espérance (OFE).<br />
            <strong>Siège social :</strong> Douala, Cameroun<br />
            <strong>Email :</strong> awan0321@yahoo.fr<br />
            <strong>Forme juridique :</strong> Organisation Non Gouvernementale (ONG) / Association à but non lucratif.
          </p>

          <h2>2. Directeur de la publication</h2>
          <p>
            Le Directeur de la publication est le Président(e) de l'OFE.
          </p>

          <h2>3. Hébergement du site</h2>
          <p>
            Le Site est hébergé par Vercel Inc.<br />
            <strong>Adresse :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis<br />
            <strong>Site Web :</strong> https://vercel.com
          </p>

          <h2>4. Propriété intellectuelle</h2>
          <p>
            L'ensemble de ce site relève de la législation sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
          </p>
          <p>
            La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du Directeur de la publication.
          </p>

          <h2>5. Limitation de responsabilité</h2>
          <p>
            L'OFE s'efforce d'assurer au mieux de ses possibilités l'exactitude et la mise à jour des informations diffusées sur le Site. Toutefois, l'OFE décline toute responsabilité pour toute imprécision, inexactitude ou omission portant sur des informations disponibles sur le Site, ainsi que pour tous dommages résultant d'une intrusion frauduleuse d'un tiers ayant entraîné une modification des informations mises à disposition sur le Site.
          </p>

          <h2>6. Droit applicable</h2>
          <p>
            Les présentes mentions légales sont soumises au droit applicable au Cameroun. En cas de litige, les tribunaux camerounais seront seuls compétents.
          </p>
        </div>
      </div>
    </div>
  );
}
