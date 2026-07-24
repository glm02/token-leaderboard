'use client'

import { useState } from 'react'

const faqs = [
  {
    question: "Qu'est-ce que TrustVibeCoders ?",
    answer: "TrustVibeCoders est un classement des développeurs qui consomment le plus de tokens IA via OpenRouter. Nous suivons l'utilisation des modèles d'IA pour créer une compétition amicale entre développeurs."
  },
  {
    question: "Comment sont calculés les tokens ?",
    answer: "Les tokens sont calculés en temps réel via l'API OpenRouter. Chaque requête envoyée aux modèles d'IA (Claude, GPT-4, etc.) est comptabilisée et agrégée pour former votre score total."
  },
  {
    question: "Est-ce que mes données sont sécurisées ?",
    answer: "Absolument. Nous utilisons uniquement votre clé API OpenRouter en lecture seule pour récupérer vos statistiques. Aucune donnée sensible n'est stockée sur nos serveurs."
  },
  {
    question: "Puis-je participer sans clé API ?",
    answer: "Non, une clé API OpenRouter est nécessaire pour suivre votre consommation de tokens. Vous pouvez obtenir une clé gratuitement sur openrouter.ai."
  },
  {
    question: "À quelle fréquence le classement est-il mis à jour ?",
    answer: "Le classement est mis à jour en temps réel. Dès que vous utilisez des tokens via OpenRouter, votre score est actualisé dans le leaderboard."
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Questions Fréquentes</h2>
      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold">{faq.question}</span>
              <svg
                className={`w-5 h-5 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === index && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
