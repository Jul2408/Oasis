import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PolitiqueCookies() {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-gutter">
        <Link href="/" className="inline-flex items-center gap-2 text-ofe-blue hover:text-ofe-pink mb-8 transition-colors font-semibold">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>
        
        <h1 className="text-4xl font-extrabold text-ofe-blue-dark mb-8">Politique des Cookies</h1>
        
        <div className="prose prose-lg max-w-none text-gray-600 prose-headings:text-ofe-blue-dark prose-a:text-ofe-pink">
          <p>
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
          </p>
          <p>
            La présente politique décrit comment l'OFE utilise des cookies et d'autres technologies de suivi sur son site internet.
          </p>

          <h2>1. Qu'est-ce qu'un cookie ?</h2>
          <p>
            Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette, smartphone) lors de la visite d'un site ou de la consultation d'une publicité. Il a pour but de collecter des informations relatives à votre navigation et de vous adresser des services adaptés à votre terminal.
          </p>

          <h2>2. Les cookies que nous utilisons</h2>
          <p>
            Nous utilisons principalement deux types de cookies :
          </p>
          <ul>
            <li><strong>Les cookies strictement nécessaires :</strong> Ces cookies sont indispensables au bon fonctionnement du site (par exemple, mémoriser votre consentement aux cookies, gérer votre session lors d'un don). Ils ne peuvent pas être désactivés.</li>
            <li><strong>Les cookies analytiques (tiers) :</strong> Si nous utilisons des outils d'analyse d'audience (comme Google Analytics), ces cookies nous permettent de connaître l'utilisation et les performances de notre site, afin d'en améliorer le fonctionnement (pages les plus consultées, etc.). Ces cookies nécessitent votre consentement préalable.</li>
          </ul>

          <h2>3. Gestion de vos préférences</h2>
          <p>
            Lors de votre première visite sur notre site, un bandeau vous informe de l'utilisation de cookies. Vous avez la possibilité d'accepter tous les cookies, de les refuser ou de paramétrer vos choix.
          </p>
          <p>
            Vous pouvez également configurer votre navigateur pour qu'il refuse tous les cookies ou qu'il vous avertisse lorsqu'un cookie est envoyé. Voici comment paramétrer les navigateurs les plus courants :
          </p>
          <ul>
            <li><strong>Google Chrome :</strong> Paramètres &gt; Confidentialité et sécurité &gt; Cookies et autres données des sites.</li>
            <li><strong>Mozilla Firefox :</strong> Options &gt; Vie privée et sécurité &gt; Cookies et données de sites.</li>
            <li><strong>Safari :</strong> Préférences &gt; Confidentialité &gt; Bloquer tous les cookies.</li>
          </ul>

          <h2>4. Durée de conservation</h2>
          <p>
            Les cookies déposés sur votre terminal sont conservés pour une durée maximale de 13 mois. À l'issue de ce délai, votre consentement sera à nouveau sollicité.
          </p>
        </div>
      </div>
    </div>
  );
}
