import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'
import { getOpenRouterStats } from '@/lib/openrouter'

export async function POST(request: Request) {
  try {
    const { apiKey } = await request.json()

    // Fetch stats from OpenRouter
    const stats = await getOpenRouterStats(apiKey)
    
    if (!stats) {
      return NextResponse.json({ error: 'Invalid API key' }, { status: 400 })
    }

    // Get current user
    const supabase = getSupabase()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Update user stats in database
    const { error } = await supabase
      .from('users')
      .update({
        total_tokens: stats.total_tokens,
        total_requests: stats.total_requests,
        last_updated: new Date().toISOString(),
      })
      .eq('id', user.id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, stats })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update stats' }, { status: 500 })
  }
}
