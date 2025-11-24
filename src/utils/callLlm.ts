import { OpenAI } from 'openai'
import 'dotenv/config'

export async function callLlm(prompt: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is not set')
  }

  const client = new OpenAI({ apiKey })
  const r = await client.chat.completions.create({
    model: 'gpt-5-nano',
    messages: [{ role: 'user', content: prompt }],
  })
  return r.choices[0].message.content || ''
}

export async function searchWeb(query: string): Promise<string> {
  const apiKey = process.env.BRAVE_API_KEY

  if (!apiKey) {
    throw new Error('BRAVE_API_KEY environment variable is not set')
  }

  try {
    const url = `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}`
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'Accept-Encoding': 'gzip',
        'X-Subscription-Token': apiKey,
      },
    })

    if (!response.ok) {
      throw new Error(`Brave API returned status ${response.status}`)
    }

    const data = await response.json()
    const results = data.web?.results || []

    if (results.length === 0) {
      return 'No results found'
    }

    // Format results
    const formattedResults = results
      .slice(0, 5)
      .map(
        (r: any) =>
          `Title: ${r.title}\nURL: ${r.url}\nDescription: ${r.description}`,
      )
      .join('\n\n')

    return formattedResults
  } catch (error) {
    console.error('Search error:', error)
    return 'Search failed'
  }
}
