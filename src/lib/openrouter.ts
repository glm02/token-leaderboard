import axios from 'axios'

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1'

export async function getOpenRouterStats(apiKey: string) {
  try {
    const response = await axios.get(`${OPENROUTER_API_URL}/auth/key`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    })

    // OpenRouter API returns usage stats
    // Note: This is a placeholder - actual API response structure may vary
    const data = response.data
    
    return {
      total_tokens: data.usage?.total_tokens || 0,
      total_requests: data.usage?.total_requests || 0,
      is_valid: data.is_valid !== false,
    }
  } catch (error) {
    console.error('Error fetching OpenRouter stats:', error)
    return null
  }
}
