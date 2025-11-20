import { OpenAI } from 'openai'
import 'dotenv/config'

export async function callLlm(prompt: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY

  return 'hi'
}
