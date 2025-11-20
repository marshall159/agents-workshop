import { Node } from 'pocketflow'
import { callLlm } from './utils/callLlm'
import { SharedStore } from './types'

export class SentimentAnalyserNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    // Read review from shared
    return shared.review || ''
  }

  async exec(review: string): Promise<string> {
    // Call LLM to analyze sentiment
    const prompt = `Analyse the sentiment of the following review and respond with ONLY one word: Positive, Negative, or Neutral.\n\nReview: ${review}`

    return await callLlm(prompt)
  }

  async execFallback(error: Error): Promise<string> {
    console.error('Error during sentiment analysis:', error.message)
    return 'Error'
  }

  async post(
    shared: SharedStore,
    _: unknown,
    execRes: string,
  ): Promise<string | undefined> {
    // Store the sentiment in shared
    shared.sentiment = execRes.trim()
    return 'next'
  }
}
