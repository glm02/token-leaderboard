'use client'

import { useEffect, useState } from 'react'
import { Trophy, Medal, Award, TrendingUp, Zap } from 'lucide-react'

type LeaderboardEntry = {
  rank: number
  user: {
    id: string
    github_username: string
    github_avatar_url: string
    total_tokens: number
    total_requests: number
  }
}

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard')
      const data = await response.json()
      setLeaderboard(data)
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatTokens = (tokens: number) => {
    if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(1)}M`
    if (tokens >= 1_000) return `${(tokens / 1_000).toFixed(1)}K`
    return tokens.toString()
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-7 h-7 text-yellow-500 drop-shadow-lg" />
    if (rank === 2) return <Medal className="w-7 h-7 text-gray-400 drop-shadow-lg" />
    if (rank === 3) return <Award className="w-7 h-7 text-orange-600 drop-shadow-lg" />
    return <span className="text-gray-500 font-bold text-lg">#{rank}</span>
  }

  const getRankBg = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30'
    if (rank === 2) return 'bg-gradient-to-r from-gray-500/10 to-gray-600/10 border-gray-500/30'
    if (rank === 3) return 'bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-500/30'
    return 'bg-white/5 border-white/10'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-orange-500 text-lg">Chargement du classement...</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Classement</h2>
          <p className="text-gray-400">Les devs qui consomment le plus de tokens</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-lg">
          <Zap className="w-5 h-5 text-orange-500" />
          <span className="text-orange-400 font-medium">{leaderboard.length} participants</span>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-3">
        {leaderboard.map((entry, index) => (
          <div
            key={entry.user.id}
            className={`relative overflow-hidden rounded-xl border backdrop-blur-sm transition-all hover:scale-[1.02] hover:shadow-lg ${getRankBg(entry.rank)}`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-4 p-5">
              {/* Rank */}
              <div className="flex-shrink-0 w-12 flex justify-center">
                {getRankIcon(entry.rank)}
              </div>

              {/* Avatar */}
              <div className="relative">
                <img
                  src={entry.user.github_avatar_url}
                  alt={entry.user.github_username}
                  className="w-14 h-14 rounded-full border-2 border-white/20"
                />
                {entry.rank <= 3 && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-dark-300">
                    {entry.rank}
                  </div>
                )}
              </div>

              {/* User info */}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-white text-lg truncate">
                  {entry.user.github_username}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <TrendingUp className="w-4 h-4" />
                  <span>{entry.user.total_requests.toLocaleString()} requêtes</span>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  {formatTokens(entry.user.total_tokens)}
                </div>
                <div className="text-sm text-gray-500">tokens</div>
              </div>
            </div>

            {/* Glow effect for top 3 */}
            {entry.rank <= 3 && (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent pointer-events-none" />
            )}
          </div>
        ))}

        {leaderboard.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏆</div>
            <div className="text-xl text-gray-400 mb-2">Aucun participant pour le moment</div>
            <div className="text-gray-500">Sois le premier à rejoindre le classement !</div>
          </div>
        )}
      </div>
    </div>
  )
}
