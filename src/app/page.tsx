import Leaderboard from '@/components/Leaderboard'
import GlobalStats from '@/components/GlobalStats'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Footer from '@/components/Footer'
import FAQ from '@/components/FAQ'
import ScrollReveal from '@/components/ScrollReveal'
import HoverCard from '@/components/HoverCard'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[rgba(214,235,253,0.14)] bg-black/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🏆</div>
            <h1 className="text-heading text-lg font-semibold text-[#f0f0f0]">
              TrustVibeCoders
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#leaderboard" className="text-sm text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
              Classement
            </a>
            <a href="#how-it-works" className="text-sm text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
              Comment ça marche
            </a>
            <a href="#faq" className="text-sm text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
              FAQ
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
        <ScrollReveal>
          <Leaderboard />
        </ScrollReveal>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Tech Stack Section */}
      <section className="border-t border-[rgba(214,235,253,0.14)] py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-12 text-[#f0f0f0]">
              Propulsé par les meilleures technologies
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              <HoverCard className="p-6 text-center">
                <div className="text-4xl mb-2">⚡</div>
                <div className="text-sm font-semibold text-[#f0f0f0]">OpenRouter</div>
                <div className="text-xs text-[#a1a4a5] mt-1">API IA unifiée</div>
              </HoverCard>
              <HoverCard className="p-6 text-center">
                <div className="text-4xl mb-2">🗄️</div>
                <div className="text-sm font-semibold text-[#f0f0f0]">Supabase</div>
                <div className="text-xs text-[#a1a4a5] mt-1">Base de données</div>
              </HoverCard>
              <HoverCard className="p-6 text-center">
                <div className="text-4xl mb-2">▲</div>
                <div className="text-sm font-semibold text-[#f0f0f0]">Next.js</div>
                <div className="text-xs text-[#a1a4a5] mt-1">Framework React</div>
              </HoverCard>
              <HoverCard className="p-6 text-center">
                <div className="text-4xl mb-2">🎨</div>
                <div className="text-sm font-semibold text-[#f0f0f0]">Tailwind CSS</div>
                <div className="text-xs text-[#a1a4a5] mt-1">Styling moderne</div>
              </HoverCard>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t border-[rgba(214,235,253,0.14)] py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <FAQ />
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Sticky CTA Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <a
          href="#leaderboard"
          className="px-6 py-3 bg-[#ff801f] text-white font-semibold rounded-full shadow-lg hover:bg-[#ffa057] transition-all hover:scale-105"
        >
          Voir le classement
        </a>
      </div>
    </main>
  )
}
