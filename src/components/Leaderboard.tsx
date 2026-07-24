'use client'

import { useEffect, useState } from 'react'
import { getSupabase } from '@/lib/supabase'

type User = {
  id: string
  github_username: string
  github_avatar_url: string
  total_tokens: number
  total_requests: number
}

export default function Leaderboard() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('total_tokens', { ascending: false })
      .limit(100)

    if (error) {
      console.error('Error fetching leaderboard:', error)
    } else {
      setUsers(data || [])
    }
    setLoading(false)
  }

  const formatTokens = (tokens: number) => {
    if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(1)}M`
    if (tokens >= 1_000) return `${(tokens / 1_000).toFixed(1)}K`
    return tokens.toString()
  }

  const getRankStyle = (rank: number) => {
    if (rank === 1) return {
      bg: 'bg-gradient-to-r from-yellow-500/10 to-accent/10',
      border: 'border-yellow-500/30',
      badge: 'bg-yellow-500 text-black',
      icon: '🥇'
    }
    if (rank === 2) return {
      bg: 'bg-bg-elevated',
      border: 'border-gray-400/30',
      badge: 'bg-gray-400 text-black',
      icon: '🥈'
    }
    if (rank === 3) return {
      bg: 'bg-bg-elevated',
      border: 'border-orange-700/30',
      badge: 'bg-orange-700 text-white',
      icon: '🥉'
    }
    return {
      bg: 'bg-bg-elevated',
      border: 'border-border-standard',
      badge: 'bg-bg-hover text-text-secondary',
      icon: null
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="text-text-tertiary text-sm">Chargement du classement...</div>
        </div>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-heading text-xl font-semibold text-text-primary mb-2">
            Aucun participant pour le moment
          </h3>
          <p className="text-text-tertiary text-sm">
            Sois le premier à rejoindre le classement !
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-heading text-3xl font-semibold text-text-primary mb-2">
            Classement
          </h2>
          <p className="text-text-tertiary text-sm">
            Les devs qui consomment le plus de tokens
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border-shadow-subtle bg-bg-elevated">
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-xs text-text-secondary font-medium">
            {users.length} participants
          </span>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-2">
        {users.map((user, index) => {
          const rank = index + 1
          const style = getRankStyle(rank)
          
          return (
            <div
              key={user.id}
              className={`relative overflow-hidden rounded-lg border ${style.border} ${style.bg} transition-all hover:scale-[1.01]`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-4 p-4">
                {/* Rank */}
                <div className="flex-shrink-0 w-12 text-center">
                  {style.icon ? (
                    <span className="text-2xl">{style.icon}</span>
                  ) : (
                    <span className="text-text-tertiary text-sm font-medium">
                      #{rank}
                    </span>
                  )}
                </div>

                {/* Avatar */}
                <img
                  src={user.github_avatar_url}
                  alt={user.github_username}
                  className="w-12 h-12 rounded-full border-shadow"
                />

                {/* User info */}
                <div className="flex-1 min-w-0">
                  <div className="text-body-tight font-semibold text-text-primary truncate">
                    {user.github_username}
                  </div>
                  <div className="text-xs text-text-tertiary mt-0.5">
                    {user.total_requests.toLocaleString()} requêtes
                  </div>
                </div>

                {/* Stats */}
                <div className="text-right">
                  <div className="text-display text-2xl font-semibold text-accent">
                    {formatTokens(user.total_tokens)}
                  </div>
                  <div className="text-xs text-text-tertiary mt-0.5">
                    tokens
                  </div>
                </div>
              </div>

              {/* Glow effect for top 3 */}
              {rank <= 3 && (
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
