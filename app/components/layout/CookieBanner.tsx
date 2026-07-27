"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, Cookie } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("ofe-cookie-consent");
    if (!consent) {
      // Delay showing the banner slightly for better UX
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("ofe-cookie-consent", "accepted");
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem("ofe-cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 pointer-events-none flex justify-center"
        >
          <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(27,42,140,0.2)] border border-gray-100 p-5 md:p-6 max-w-4xl w-full flex flex-col md:flex-row items-center gap-6 pointer-events-auto">
            <div className="flex-shrink-0 bg-ofe-pink/10 p-3 rounded-full">
              <Cookie className="w-8 h-8 text-ofe-pink" />
            </div>
            <div className="flex-grow">
              <h3 className="font-bold text-ofe-blue-dark mb-1">Nous respectons votre vie privée</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Notre site utilise des cookies pour analyser notre trafic et vous offrir une meilleure expérience. Vous pouvez choisir d'accepter ou de refuser ces cookies. Pour en savoir plus, consultez notre <Link href="/politique-cookies" className="text-ofe-pink hover:underline font-semibold">Politique des Cookies</Link>.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-shrink-0">
              <button
                onClick={declineCookies}
                className="px-6 py-2.5 rounded-full border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors text-sm"
              >
                Refuser
              </button>
              <button
                onClick={acceptCookies}
                className="px-6 py-2.5 rounded-full bg-ofe-blue text-white font-semibold hover:bg-ofe-blue-dark shadow-lg shadow-ofe-blue/20 transition-colors text-sm"
              >
                Accepter
              </button>
            </div>
            
            {/* Close button (acts as decline/dismiss) */}
            <button
              onClick={declineCookies}
              className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-600"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
