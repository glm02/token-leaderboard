export default function Hero() {
  return (
    <section className="border-b border-[rgba(214,235,253,0.14)]">
      <div className="max-w-[1200px] mx-auto px-6 py-24 text-center">
        <h2 className="text-display text-6xl font-semibold text-[#f0f0f0] mb-6">
          Qui consomme le plus
          <br />
          <span className="text-[#ff801f]">de tokens IA ?</span>
        </h2>
        <p className="text-body-tight text-lg text-[#a1a4a5] max-w-2xl mx-auto mb-8">
          Classement en temps réel des développeurs qui utilisent le plus les assistants IA via OpenRouter.
          <br />
          Découvre qui code le plus avec l'aide de l'intelligence artificielle.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="#leaderboard"
            className="btn btn-primary"
          >
            Voir le classement
          </a>
          <a
            href="#how-it-works"
            className="btn btn-ghost"
          >
            Comment ça marche
          </a>
        </div>
      </div>
    </section>
  )
}
