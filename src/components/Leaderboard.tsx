'use client'

import { useEffect, useState } from 'react'
import { Trophy, Medal, Award } from 'lucide-react'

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
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />
    if (rank === 3) return <Award className="w-6 h-6 text-orange-600" />
    return <span className="text-gray-500 font-semibold">#{rank}</span>
  }

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
        <h2 className="text-2xl font-bold text-white">Classement par tokens consommés</h2>
      </div>

      <div className="divide-y divide-gray-100">
        {leaderboard.map((entry) => (
          <div
            key={entry.user.id}
            className="flex items-center gap-4 px-6 py-4 hover:bg-orange-50 transition"
          >
            <div className="flex-shrink-0 w-12 flex justify-center">
              {getRankIcon(entry.rank)}
            </div>

            <img
              src={entry.user.github_avatar_url}
              alt={entry.user.github_username}
              className="w-12 h-12 rounded-full"
            />

            <div className="flex-1">
              <div className="font-semibold text-gray-900">
                {entry.user.github_username}
              </div>
              <div className="text-sm text-gray-500">
                {entry.user.total_requests} requêtes
              </div>
            </div>

            <div className="text-right">
              <div className="text-2xl font-bold text-orange-600">
                {formatTokens(entry.user.total_tokens)}
              </div>
              <div className="text-sm text-gray-500">tokens</div>
            </div>
          </div>
        ))}

        {leaderboard.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Aucun utilisateur pour le moment. Sois le premier à te connecter !
          </div>
        )}
      </div>
    </div>
  )
}
