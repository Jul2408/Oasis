"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Check, Heart, Phone, Shield, Loader2, CreditCard } from "lucide-react";
import Image from "next/image";

declare global {
  interface Window {
    CinetPay?: {
      setConfig: (config: object) => void;
      setSignatureData: (data: object) => void;
      addPaymentListener: (cb: (paymentObject: { status: string }) => void) => void;
      embed: () => void;
    };
  }
}

const PRESET_AMOUNTS = [
  { value: 5000, label: "5 000 FCFA", desc: "1 kit scolaire complet" },
  { value: 10000, label: "10 000 FCFA", desc: "2 kits scolaires" },
  { value: 20000, label: "20 000 FCFA", desc: "Vivres pour 1 famille / 1 mois" },
  { value: 50000, label: "50 000 FCFA", desc: "Panier alimentaire + kits" },
  { value: 100000, label: "100 000 FCFA", desc: "Soutien de 10 familles" },
  { value: 0, label: "Autre montant", desc: "Choisissez votre montant" },
];

const IMPACT_ITEMS = [
  { amount: "5 000 FCFA", label: "1 kit scolaire complet", desc: "Cahiers, stylos, calculatrice, sac" },
  { amount: "20 000 FCFA", label: "Vivres pour 1 famille", desc: "Riz, pâtes, savon — 1 mois" },
  { amount: "100 000 FCFA", label: "10 familles soutenues", desc: "Kits + alimentation combinés" },
];

function generateTransactionId() {
  return "OFE-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7).toUpperCase();
}

export default function FaireUnDon() {
  const [selectedAmount, setSelectedAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState(false);
  const [step, setStep] = useState<"amount" | "info" | "payment">("amount");
  const [isLoading, setIsLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const finalAmount = isCustom ? parseInt(customAmount || "0", 10) : selectedAmount;

  // Load CinetPay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.cinetpay.com/seamless/main.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  function handleSelectAmount(value: number) {
    if (value === 0) {
      setIsCustom(true);
      setSelectedAmount(0);
    } else {
      setIsCustom(false);
      setSelectedAmount(value);
      setCustomAmount("");
    }
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handlePay() {
    if (!window.CinetPay) {
      alert("Le système de paiement n'est pas encore prêt. Veuillez réessayer.");
      return;
    }
    setIsLoading(true);

    const transId = generateTransactionId();

    window.CinetPay.setConfig({
      apikey: "VOTRE_API_KEY_CINETPAY", // ← À remplacer par votre vraie clé API CinetPay
      site_id: "VOTRE_SITE_ID",         // ← À remplacer par votre vrai Site ID CinetPay
      notify_url: "https://votre-site.com/api/notify", // URL de notification (à configurer côté serveur)
      mode: "TEST", // Remplacer par "PRODUCTION" une fois prêt
    });

    window.CinetPay.setSignatureData({
      transaction_id: transId,
      amount: finalAmount,
      currency: "XAF",
      channels: "ALL",  // Mobile Money + Carte
      description: `Don OFE — ${finalAmount.toLocaleString("fr-FR")} FCFA`,
      customer_name: form.lastName,
      customer_surname: form.firstName,
      customer_email: form.email,
      customer_phone_number: form.phone,
      customer_address: "Cameroun",
      customer_city: "Douala",
      customer_country: "CM",
      customer_state: "CM",
      customer_zip_code: "00000",
    });

    window.CinetPay.addPaymentListener(function (paymentObject) {
      setIsLoading(false);
      if (paymentObject.status === "ACCEPTED") {
        setPaymentSuccess(true);
        setStep("payment");
      } else {
        alert("Paiement non finalisé. Vous pouvez réessayer.");
      }
    });

    window.CinetPay.embed();
    setIsLoading(false);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-ofe-blue-deep py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/photos/mission-kits-table-01.jpeg"
            alt="Don OFE"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-label mb-4 justify-center text-ofe-pink">
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" /> Faire un don{" "}
              <span className="w-8 h-0.5 bg-ofe-pink inline-block" />
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Chaque franc allume une flamme
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              100% de votre don va directement aux enfants et familles que nous accompagnons à Douala.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-ofe-cream min-h-screen">
        <div className="max-w-6xl mx-auto px-gutter grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left: Impact column */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="text-2xl font-extrabold text-ofe-blue-dark mb-2">Votre impact</h2>
              <p className="text-gray-500 text-sm mb-6">Ce que votre générosité rend possible concrètement :</p>
              <div className="space-y-4">
                {IMPACT_ITEMS.map((item) => (
                  <div key={item.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                    <p className="text-ofe-pink font-extrabold text-lg">{item.amount}</p>
                    <p className="font-bold text-ofe-blue-dark text-sm">{item.label}</p>
                    <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-ofe-blue-deep rounded-2xl p-5 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-ofe-pink" />
                  <span className="font-bold text-sm">Paiement 100% sécurisé</span>
                </div>
                <p className="text-white/60 text-xs">
                  Vos paiements sont traités par CinetPay, la plateforme de confiance pour le Mobile Money (MTN, Orange, Wave) et les cartes bancaires en Afrique.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Form column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
            >
              {/* Progress bar */}
              <div className="flex border-b border-gray-100">
                {(["amount", "info", "payment"] as const).map((s, i) => (
                  <div
                    key={s}
                    className={`flex-1 py-3 text-center text-xs font-bold uppercase tracking-wider transition-colors ${
                      step === s
                        ? "bg-ofe-blue text-white"
                        : i < ["amount", "info", "payment"].indexOf(step)
                        ? "bg-ofe-blue/10 text-ofe-blue"
                        : "text-gray-400"
                    }`}
                  >
                    {i + 1}. {s === "amount" ? "Montant" : s === "info" ? "Vos infos" : "Paiement"}
                  </div>
                ))}
              </div>

              <div className="p-8 md:p-10">
                {/* STEP 1: Choose amount */}
                {step === "amount" && !paymentSuccess && (
                  <div>
                    <h3 className="text-2xl font-extrabold text-ofe-blue-dark mb-2">Choisissez un montant</h3>
                    <p className="text-gray-400 text-sm mb-8">Tous les montants en FCFA (Franc CFA)</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                      {PRESET_AMOUNTS.map((a) => (
                        <button
                          key={a.value}
                          onClick={() => handleSelectAmount(a.value)}
                          className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                            (a.value === 0 && isCustom) || (!isCustom && selectedAmount === a.value)
                              ? "border-ofe-pink bg-ofe-pink/5 shadow-md"
                              : "border-gray-200 hover:border-ofe-pink/50 hover:bg-ofe-pink/5"
                          }`}
                        >
                          <p className={`font-extrabold text-base ${
                            (a.value === 0 && isCustom) || (!isCustom && selectedAmount === a.value)
                              ? "text-ofe-pink"
                              : "text-ofe-blue-dark"
                          }`}>
                            {a.label}
                          </p>
                          <p className="text-gray-400 text-xs mt-0.5">{a.desc}</p>
                        </button>
                      ))}
                    </div>

                    {isCustom && (
                      <div className="mb-6">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Votre montant (FCFA)</label>
                        <input
                          type="number"
                          min={1000}
                          placeholder="Ex: 15000"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          className="w-full border-2 border-ofe-pink rounded-xl px-4 py-3 text-xl font-bold text-ofe-blue-dark focus:outline-none focus:border-ofe-blue"
                        />
                        {parseInt(customAmount || "0") < 1000 && customAmount !== "" && (
                          <p className="text-red-500 text-xs mt-1">Le montant minimum est de 1 000 FCFA</p>
                        )}
                      </div>
                    )}

                    <button
                      disabled={finalAmount < 1000}
                      onClick={() => setStep("info")}
                      className="btn-primary w-full py-4 text-base disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                      Continuer — {finalAmount >= 1000 ? `${finalAmount.toLocaleString("fr-FR")} FCFA` : "Montant invalide"}
                    </button>
                  </div>
                )}

                {/* STEP 2: Donor info */}
                {step === "info" && !paymentSuccess && (
                  <div>
                    <button onClick={() => setStep("amount")} className="text-sm text-ofe-blue mb-6 hover:underline flex items-center gap-1">
                      ← Retour
                    </button>
                    <h3 className="text-2xl font-extrabold text-ofe-blue-dark mb-2">Vos informations</h3>
                    <p className="text-gray-400 text-sm mb-8">
                      Montant sélectionné :{" "}
                      <span className="text-ofe-pink font-bold">{finalAmount.toLocaleString("fr-FR")} FCFA</span>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Prénom *</label>
                        <input
                          type="text"
                          name="firstName"
                          required
                          value={form.firstName}
                          onChange={handleFormChange}
                          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-ofe-blue transition-colors"
                          placeholder="Jean"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Nom *</label>
                        <input
                          type="text"
                          name="lastName"
                          required
                          value={form.lastName}
                          onChange={handleFormChange}
                          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-ofe-blue transition-colors"
                          placeholder="Dupont"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-bold text-gray-700 mb-1">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleFormChange}
                        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-ofe-blue transition-colors"
                        placeholder="email@exemple.com"
                      />
                    </div>
                    <div className="mb-8">
                      <label className="block text-sm font-bold text-gray-700 mb-1">Téléphone (Mobile Money)</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleFormChange}
                        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-ofe-blue transition-colors"
                        placeholder="+237 6XX XXX XXX"
                      />
                      <p className="text-gray-400 text-xs mt-1">Requis si vous payez par MTN Mobile Money ou Orange Money</p>
                    </div>

                    {/* Payment methods preview */}
                    <div className="bg-gray-50 rounded-2xl p-4 mb-8 flex flex-wrap gap-3 items-center">
                      <span className="text-xs font-bold text-gray-500 mr-1">Méthodes acceptées :</span>
                      <span className="bg-yellow-400 text-black text-xs font-extrabold px-3 py-1 rounded-full">MTN MoMo</span>
                      <span className="bg-orange-500 text-white text-xs font-extrabold px-3 py-1 rounded-full">Orange Money</span>
                      <span className="bg-blue-500 text-white text-xs font-extrabold px-3 py-1 rounded-full">Wave</span>
                      <span className="bg-gray-800 text-white text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1"><CreditCard className="w-3 h-3" /> Carte</span>
                    </div>

                    <button
                      disabled={!form.firstName || !form.lastName || !form.email || isLoading}
                      onClick={handlePay}
                      className="btn-primary w-full py-4 text-base disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Chargement…</>
                      ) : (
                        <><Phone className="w-5 h-5" /> Payer {finalAmount.toLocaleString("fr-FR")} FCFA maintenant</>
                      )}
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
                      <Shield className="w-3.5 h-3.5" /> Paiement sécurisé par CinetPay
                    </p>
                  </div>
                )}

                {/* STEP 3: Payment success */}
                {paymentSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-extrabold text-ofe-blue-dark mb-3">Merci pour votre don !</h3>
                    <p className="text-gray-500 mb-2">
                      Votre don de{" "}
                      <span className="font-bold text-ofe-pink">
                        {finalAmount.toLocaleString("fr-FR")} FCFA
                      </span>{" "}
                      a bien été reçu.
                    </p>
                    <p className="text-gray-400 text-sm mb-8">
                      Un email de confirmation vous sera envoyé à <strong>{form.email}</strong>.<br />
                      Votre générosité transforme des vies à Douala. 🙏
                    </p>
                    <button
                      onClick={() => {
                        setPaymentSuccess(false);
                        setStep("amount");
                        setForm({ firstName: "", lastName: "", email: "", phone: "" });
                        setSelectedAmount(5000);
                      }}
                      className="btn-secondary"
                    >
                      Faire un autre don
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Alternative methods */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <h4 className="font-bold text-ofe-blue-dark mb-4">Autres façons de nous aider</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-ofe-blue/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-ofe-blue font-bold text-xs">SCB</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Virement Bancaire (SCB Cameroun)</p>
                    <p className="text-gray-500">Envoyez-nous un email pour obtenir notre RIB.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-ofe-pink/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Heart className="w-4 h-4 text-ofe-pink" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Dons en nature</p>
                    <p className="text-gray-500">Vêtements, livres, nourriture — contactez-nous : <a href="mailto:awan0321@yahoo.fr" className="text-ofe-blue hover:underline">awan0321@yahoo.fr</a></p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
