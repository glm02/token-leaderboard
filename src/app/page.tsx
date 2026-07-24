'use client'

import { useEffect, useState } from 'react'
import { getSupabase } from '@/lib/supabase'
import Leaderboard from '@/components/Leaderboard'
import Hero from '@/components/Hero'
import UserPanel from '@/components/UserPanel'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = getSupabase()
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      setLoading(false)
    })
  }, [])

  const handleLogin = async () => {
    const supabase = getSupabase()
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    })
  }

  const handleLogout = async () => {
    const supabase = getSupabase()
    await supabase.auth.signOut()
    setUser(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-orange-500 text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-dark-400/80">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🏆</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              Token Leaderboard
            </h1>
          </div>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {user.user_metadata.avatar_url && (
                  <img
                    src={user.user_metadata.avatar_url}
                    alt="avatar"
                    className="w-10 h-10 rounded-full border-2 border-orange-500"
                  />
                )}
                <span className="text-gray-300 font-medium">
                  {user.user_metadata.user_name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition text-sm"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-lg transition glow-orange-hover"
            >
              Se connecter avec GitHub
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      {!user && <Hero onLogin={handleLogin} />}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {user && <UserPanel user={user} />}
        
        <div className="animate-fade-in">
          <Leaderboard />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>Powered by OpenRouter API • Built with Next.js & Supabase</p>
        </div>
      </footer>
    </main>
  )
}
