export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-[rgba(214,235,253,0.14)]">
      <div className="max-w-[1200px] mx-auto px-6 py-24">
        <h2 className="text-display text-4xl font-semibold text-[#f0f0f0] mb-4 text-center">
          Comment ça marche
        </h2>
        <p className="text-body-tight text-lg text-[#a1a4a5] max-w-2xl mx-auto mb-16 text-center">
          Un système simple et transparent pour suivre ta consommation de tokens IA
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="card-elevated p-8">
            <div className="w-12 h-12 rounded-full bg-[#ff801f]/20 flex items-center justify-center mb-6">
              <span className="text-[#ff801f] text-xl font-semibold">1</span>
            </div>
            <h3 className="text-heading text-xl font-semibold text-[#f0f0f0] mb-3">
              Connecte ta clé API
            </h3>
            <p className="text-body-tight text-[#a1a4a5]">
              Ajoute ta clé API OpenRouter pour synchroniser automatiquement tes statistiques de consommation de tokens.
            </p>
          </div>

          {/* Step 2 */}
          <div className="card-elevated p-8">
            <div className="w-12 h-12 rounded-full bg-[#ff801f]/20 flex items-center justify-center mb-6">
              <span className="text-[#ff801f] text-xl font-semibold">2</span>
            </div>
            <h3 className="text-heading text-xl font-semibold text-[#f0f0f0] mb-3">
              Code avec l'IA
            </h3>
            <p className="text-body-tight text-[#a1a4a5]">
              Utilise tes assistants IA préférés (Claude, GPT-4, etc.) via OpenRouter pour tes projets de développement.
            </p>
          </div>

          {/* Step 3 */}
          <div className="card-elevated p-8">
            <div className="w-12 h-12 rounded-full bg-[#ff801f]/20 flex items-center justify-center mb-6">
              <span className="text-[#ff801f] text-xl font-semibold">3</span>
            </div>
            <h3 className="text-heading text-xl font-semibold text-[#f0f0f0] mb-3">
              Monte dans le classement
            </h3>
            <p className="text-body-tight text-[#a1a4a5]">
              Tes statistiques se mettent à jour automatiquement et tu gravis les échelons du leaderboard en temps réel.
            </p>
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-16 card-elevated p-8 max-w-3xl mx-auto">
          <h3 className="text-heading text-2xl font-semibold text-[#f0f0f0] mb-4 text-center">
            Pourquoi ce classement ?
          </h3>
          <p className="text-body-tight text-[#a1a4a5] text-center leading-relaxed">
            L'IA transforme la façon dont nous codons. Ce leaderboard célèbre les développeurs qui 
            exploitent au maximum ces outils pour être plus productifs, créer plus vite, et repousser 
            les limites de ce qui est possible. Que tu sois un power user de Claude, un accro de GPT-4, 
            ou un explorateur de modèles open source, ta consommation de tokens raconte ton histoire.
          </p>
        </div>
      </div>
    </section>
  )
}
