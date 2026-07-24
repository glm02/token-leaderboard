'use client'

import { useEffect, useState } from 'react'
import { getSupabase } from '@/lib/supabase'

export default function GlobalStats() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTokens: 0,
    totalRequests: 0,
    avgTokensPerUser: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('users')
      .select('total_tokens, total_requests')

    if (error) {
      console.error('Error fetching stats:', error)
      setLoading(false)
      return
    }

    if (data) {
      const totalTokens = data.reduce((sum, user) => sum + user.total_tokens, 0)
      const totalRequests = data.reduce((sum, user) => sum + user.total_requests, 0)
      const totalUsers = data.length
      const avgTokensPerUser = totalUsers > 0 ? Math.round(totalTokens / totalUsers) : 0

      setStats({
        totalUsers,
        totalTokens,
        totalRequests,
        avgTokensPerUser,
      })
    }
    setLoading(false)
  }

  const formatNumber = (num: number) => {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
    return num.toString()
  }

  if (loading) {
    return (
      <div className="border-b border-[rgba(214,235,253,0.14)]">
        <div className="max-w-[1200px] mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-[#0a0a0a] rounded-2xl animate-pulse border border-[rgba(214,235,253,0.14)]" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="border-b border-[rgba(214,235,253,0.14)]">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="card-elevated p-6">
            <div className="text-text-tertiary text-sm mb-2">Développeurs</div>
            <div className="text-display text-3xl font-semibold text-text-primary">
              {stats.totalUsers}
            </div>
          </div>

          <div className="card-elevated p-6">
            <div className="text-text-tertiary text-sm mb-2">Tokens totaux</div>
            <div className="text-display text-3xl font-semibold text-[#ff801f]">
              {formatNumber(stats.totalTokens)}
            </div>
          </div>

          <div className="card-elevated p-6">
            <div className="text-text-tertiary text-sm mb-2">Requêtes totales</div>
            <div className="text-display text-3xl font-semibold text-text-primary">
              {formatNumber(stats.totalRequests)}
            </div>
          </div>

          <div className="card-elevated p-6">
            <div className="text-text-tertiary text-sm mb-2">Moy. par dev</div>
            <div className="text-display text-3xl font-semibold text-text-primary">
              {formatNumber(stats.avgTokensPerUser)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
