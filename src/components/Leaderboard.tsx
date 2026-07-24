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
      bg: 'bg-[#111111]',
      border: 'border-[rgba(255,128,31,0.4)]',
      glow: true,
    }
    if (rank === 2) return {
      bg: 'bg-[#0d0d0d]',
      border: 'border-[rgba(214,235,253,0.25)]',
      glow: false,
    }
    if (rank === 3) return {
      bg: 'bg-[#0d0d0d]',
      border: 'border-[rgba(214,235,253,0.19)]',
      glow: false,
    }
    return {
      bg: 'bg-[#0a0a0a]',
      border: 'border-[rgba(214,235,253,0.14)]',
      glow: false,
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
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(214,235,253,0.19)] bg-[#0a0a0a]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#ff801f]" />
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
              className={`relative overflow-hidden rounded-2xl border ${style.border} ${style.bg} transition-all duration-200 hover:border-[rgba(214,235,253,0.25)]`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-4 p-5">
                {/* Rank */}
                <div className="flex-shrink-0 w-10 text-center">
                  {rank === 1 && <span className="text-xl">🥇</span>}
                  {rank === 2 && <span className="text-xl">🥈</span>}
                  {rank === 3 && <span className="text-xl">🥉</span>}
                  {rank > 3 && (
                    <span className="text-text-tertiary text-sm font-medium">
                      #{rank}
                    </span>
                  )}
                </div>

                {/* Avatar */}
                <img
                  src={user.github_avatar_url}
                  alt={user.github_username}
                  className="w-11 h-11 rounded-full border border-[rgba(214,235,253,0.19)]"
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
                  <div className="text-display text-2xl font-semibold text-[#ff801f]">
                    {formatTokens(user.total_tokens)}
                  </div>
                  <div className="text-xs text-text-tertiary mt-0.5">
                    tokens
                  </div>
                </div>
              </div>

              {/* Glow effect for #1 */}
              {style.glow && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff801f]/5 to-transparent pointer-events-none" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
