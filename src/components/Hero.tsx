'use client'

interface HeroProps {
  onLogin: () => void
}

export default function Hero({ onLogin }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
      
      <div className="relative max-w-[1200px] mx-auto px-6 py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border-shadow-subtle bg-bg-elevated">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs text-text-secondary font-medium">
              Classement en temps réel
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-display text-5xl md:text-6xl font-semibold text-text-primary mb-6">
            Qui consomme le plus
            <br />
            <span className="text-accent">de tokens IA ?</span>
          </h2>

          {/* Description */}
          <p className="text-body-tight text-lg text-text-secondary mb-8 max-w-2xl leading-relaxed">
            Connecte ton compte GitHub, ajoute ta clé API OpenRouter, et découvre ton classement 
            parmi les développeurs qui utilisent le plus les assistants IA.
          </p>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={onLogin}
              className="btn btn-primary text-base px-6 py-3"
            >
              Rejoindre le classement
            </button>
            <span className="text-sm text-text-tertiary">
              Gratuit • Open Source
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
