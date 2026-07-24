'use client'

import { useState, useEffect } from 'react'
import { getSupabase } from '@/lib/supabase'

interface UserPanelProps {
  user: any
}

export default function UserPanel({ user }: UserPanelProps) {
  const [apiKey, setApiKey] = useState('')
  const [stats, setStats] = useState<{ total_tokens: number; total_requests: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    fetchUserStats()
  }, [user])

  const fetchUserStats = async () => {
    setLoading(true)
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('users')
      .select('total_tokens, total_requests')
      .eq('id', user.id)
      .single()

    if (!error && data) {
      setStats(data)
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!apiKey.trim()) return

    setSaving(true)
    setMessage(null)

    try {
      const response = await fetch('/api/user/update-stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: 'Clé API enregistrée avec succès !' })
        setApiKey('')
        fetchUserStats()
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors de l\'enregistrement' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erreur de connexion au serveur' })
    }

    setSaving(false)
  }

  const formatTokens = (tokens: number) => {
    if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(1)}M`
    if (tokens >= 1_000) return `${(tokens / 1_000).toFixed(1)}K`
    return tokens.toString()
  }

  return (
    <div className="max-w-2xl mx-auto mb-12">
      <div className="rounded-lg border border-border-standard bg-bg-elevated p-6">
        <h3 className="text-heading text-xl font-semibold text-text-primary mb-6">
          Ton profil
        </h3>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="rounded-lg border border-border-subtle bg-bg-panel p-4">
              <div className="text-xs text-text-tertiary mb-1">Tokens consommés</div>
              <div className="text-display text-2xl font-semibold text-accent">
                {formatTokens(stats.total_tokens)}
              </div>
            </div>
            <div className="rounded-lg border border-border-subtle bg-bg-panel p-4">
              <div className="text-xs text-text-tertiary mb-1">Requêtes</div>
              <div className="text-display text-2xl font-semibold text-text-primary">
                {stats.total_requests.toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {/* API Key Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="apiKey" className="block text-sm text-text-secondary mb-2">
              Clé API OpenRouter
            </label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-or-..."
              className="input w-full"
              disabled={saving}
            />
          </div>

          <button
            type="submit"
            disabled={saving || !apiKey.trim()}
            className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer la clé'}
          </button>

          {message && (
            <div className={`text-sm ${message.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {message.text}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
