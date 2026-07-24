import Leaderboard from '@/components/Leaderboard'
import GlobalStats from '@/components/GlobalStats'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border-subtle bg-black/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🏆</div>
            <h1 className="text-heading text-lg font-semibold text-text-primary">
              Token Leaderboard
            </h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border-subtle">
        <div className="max-w-[1200px] mx-auto px-6 py-24 text-center">
          <h2 className="text-display text-6xl font-semibold text-text-primary mb-6">
            Qui consomme le plus
            <br />
            <span className="text-accent">de tokens IA ?</span>
          </h2>
          <p className="text-body-tight text-lg text-text-secondary max-w-2xl mx-auto">
            Classement en temps réel des développeurs qui utilisent le plus les assistants IA via OpenRouter.
          </p>
        </div>
      </section>

      {/* Global Stats */}
      <GlobalStats />

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="animate-fade-in">
          <Leaderboard />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border-subtle mt-20 py-8">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <p className="text-text-tertiary text-xs">
            Propulsé par OpenRouter API • Construit avec Next.js & Supabase
          </p>
        </div>
      </footer>
    </main>
  )
}
