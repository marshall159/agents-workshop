import { OpenAI } from 'openai'
import 'dotenv/config'

export async function callLlm(
  messages: Array<{ role: string; content: string }>,
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is not set')
  }

  const client = new OpenAI({ apiKey })
  const r = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: messages as any,
  })
  return r.choices[0].message.content || ''
}
