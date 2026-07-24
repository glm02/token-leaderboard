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
        <div className="text-text-tertiary text-sm">Chargement...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-panel/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🏆</div>
            <h1 className="text-heading text-lg font-semibold text-text-primary">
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
                    className="w-8 h-8 rounded-full border-shadow"
                  />
                )}
                <span className="text-sm text-text-secondary font-medium">
                  {user.user_metadata.user_name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-ghost text-xs"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="btn btn-primary"
            >
              Se connecter avec GitHub
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      {!user && <Hero onLogin={handleLogin} />}

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        {user && <UserPanel user={user} />}
        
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
