import Leaderboard from '@/components/Leaderboard'
import GlobalStats from '@/components/GlobalStats'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[rgba(214,235,253,0.14)] bg-black/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🏆</div>
            <h1 className="text-heading text-lg font-semibold text-[#f0f0f0]">
              Token Leaderboard
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#leaderboard" className="text-sm text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
              Classement
            </a>
            <a href="#how-it-works" className="text-sm text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
              Comment ça marche
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <Hero />

      {/* Global Stats */}
      <GlobalStats />

      {/* Leaderboard */}
      <section id="leaderboard" className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="animate-fade-in">
          <Leaderboard />
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Footer */}
      <Footer />
    </main>
  )
}
