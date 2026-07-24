'use client'

import { useEffect, useState } from 'react'
import { getSupabase } from '@/lib/supabase'
import Leaderboard from '@/components/Leaderboard'

export default function Home() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const supabase = getSupabase()
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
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

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-orange-600">
            🏆 Token Leaderboard
          </h1>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-700">{user.user_metadata.user_name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition"
            >
              Se connecter avec GitHub
            </button>
          )}
        </header>

        <Leaderboard />
      </div>
    </main>
  )
}
