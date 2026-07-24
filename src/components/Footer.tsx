export default function Footer() {
  return (
    <footer className="border-t border-[rgba(214,235,253,0.14)] mt-20">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-2xl">🏆</div>
              <h3 className="text-heading text-lg font-semibold text-[#f0f0f0]">
                Token Leaderboard
              </h3>
            </div>
            <p className="text-body-tight text-[#a1a4a5] max-w-md">
              Le classement des développeurs qui consomment le plus de tokens IA. 
              Propulsé par OpenRouter et construit avec Next.js + Supabase.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-heading text-sm font-semibold text-[#f0f0f0] mb-4 uppercase tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#leaderboard" className="text-body-tight text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
                  Classement
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-body-tight text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
                  Comment ça marche
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-heading text-sm font-semibold text-[#f0f0f0] mb-4 uppercase tracking-wide">
              Ressources
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="https://openrouter.ai" target="_blank" rel="noopener noreferrer" className="text-body-tight text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
                  OpenRouter
                </a>
              </li>
              <li>
                <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-body-tight text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
                  Supabase
                </a>
              </li>
              <li>
                <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="text-body-tight text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors">
                  Next.js
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[rgba(214,235,253,0.14)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-body-tight text-[#5c5c5c] text-sm">
            © 2026 Token Leaderboard. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-body-tight text-[#5c5c5c] text-sm">
              Fait avec 🧡 par la communauté
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
