'use client'

import { Trophy, Zap, TrendingUp } from 'lucide-react'

interface HeroProps {
  onLogin: () => void
}

export default function Hero({ onLogin }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-6 animate-fade-in">
            <Zap className="w-4 h-4 text-orange-500" />
            <span className="text-sm text-orange-400 font-medium">
              Classement des devs les plus actifs
            </span>
          </div>

          {/* Title */}
          <h2 className="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">
            <span className="bg-gradient-to-r from-white via-orange-200 to-orange-400 bg-clip-text text-transparent">
              Qui consomme le plus
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              de tokens IA ?
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto animate-slide-up">
            Connecte ton compte GitHub, ajoute ta clé OpenRouter, et découvre ton classement 
            parmi les développeurs qui utilisent le plus les assistants IA.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <button
              onClick={onLogin}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold rounded-xl transition glow-orange-hover text-lg"
            >
              Rejoindre le classement
            </button>
            
            <div className="flex items-center gap-2 text-gray-400">
              <TrendingUp className="w-5 h-5" />
              <span>Gratuit • Open Source</span>
            </div>
          </div>

          {/* Stats preview */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                <Trophy className="w-8 h-8 mx-auto mb-2" />
              </div>
              <div className="text-sm text-gray-400">Classement en temps réel</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                <Zap className="w-8 h-8 mx-auto mb-2" />
              </div>
              <div className="text-sm text-gray-400">Stats OpenRouter</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
              </div>
              <div className="text-sm text-gray-400">Mise à jour auto</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
