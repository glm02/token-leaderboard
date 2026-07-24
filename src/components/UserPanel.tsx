'use client'

import { useState, useEffect } from 'react'
import { Key, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'
import { getSupabase } from '@/lib/supabase'

interface UserPanelProps {
  user: any
}

export default function UserPanel({ user }: UserPanelProps) {
  const [apiKey, setApiKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [stats, setStats] = useState<{ total_tokens: number; total_requests: number } | null>(null)
  const [hasKey, setHasKey] = useState(false)

  useEffect(() => {
    checkUserStats()
  }, [user])

  const checkUserStats = async () => {
    const supabase = getSupabase()
    const { data } = await supabase
      .from('users')
      .select('total_tokens, total_requests, openrouter_api_key')
      .eq('id', user.id)
      .single()

    if (data) {
      setStats({ total_tokens: data.total_tokens, total_requests: data.total_requests })
      setHasKey(!!data.openrouter_api_key)
    }
  }

  const handleSubmitKey = async () => {
    if (!apiKey.trim()) return

    setLoading(true)
    setStatus('idle')

    try {
      const response = await fetch('/api/user/update-stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setStats(data.stats)
        setHasKey(true)
        setApiKey('')
      } else {
        setStatus('error')
        console.error(data.error)
      }
    } catch (error) {
      setStatus('error')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefreshStats = async () => {
    if (!hasKey) return

    setLoading(true)
    try {
      const supabase = getSupabase()
      const { data: userData } = await supabase
        .from('users')
        .select('openrouter_api_key')
        .eq('id', user.id)
        .single()

      if (userData?.openrouter_api_key) {
        const response = await fetch('/api/user/update-stats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ apiKey: userData.openrouter_api_key }),
        })

        const data = await response.json()
        if (response.ok) {
          setStats(data.stats)
        }
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto mb-12">
      <div className="bg-gradient-to-br from-dark-200 to-dark-300 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Ton profil</h3>
          {hasKey && (
            <button
              onClick={handleRefreshStats}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 rounded-lg transition text-orange-400 text-sm"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Actualiser
            </button>
          )}
        </div>

        {/* Stats display */}
        {stats && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <div className="text-sm text-gray-400 mb-1">Tokens consommés</div>
              <div className="text-2xl font-bold text-orange-500">
                {stats.total_tokens >= 1_000_000
                  ? `${(stats.total_tokens / 1_000_000).toFixed(1)}M`
                  : stats.total_tokens >= 1_000
                  ? `${(stats.total_tokens / 1_000).toFixed(1)}K`
                  : stats.total_tokens}
              </div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <div className="text-sm text-gray-400 mb-1">Requêtes</div>
              <div className="text-2xl font-bold text-orange-500">
                {stats.total_requests.toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {/* API Key input */}
        {!hasKey ? (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <Key className="w-4 h-4 inline mr-2" />
              Clé API OpenRouter
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-or-..."
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 transition"
              />
              <button
                onClick={handleSubmitKey}
                disabled={loading || !apiKey.trim()}
                className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition"
              >
                {loading ? '...' : 'Connecter'}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Ta clé est stockée de manière sécurisée et utilisée uniquement pour récupérer tes stats.
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-green-400">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm">Clé API connectée</span>
          </div>
        )}

        {/* Status messages */}
        {status === 'success' && (
          <div className="mt-4 flex items-center gap-2 text-green-400 text-sm">
            <CheckCircle className="w-4 h-4" />
            Stats mises à jour avec succès !
          </div>
        )}
        {status === 'error' && (
          <div className="mt-4 flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4" />
            Erreur lors de la mise à jour. Vérifie ta clé API.
          </div>
        )}
      </div>
    </div>
  )
}
