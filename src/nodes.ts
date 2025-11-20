import { Node } from 'pocketflow'
import { callLlm } from './utils/callLlm'
import { SharedStore } from './types'

export class SummariseFileNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    // Read text from shared
    return shared.text || ''
  }

  async exec(text: string): Promise<string> {
    // Call LLM to summarize the text
    const prompt = `Please summarize the following text concisely:\n\n${text}`

    return await callLlm(prompt)
  }

  async execFallback(error: Error): Promise<string> {
    console.error('Error during summarisation:', error.message)
    return 'Sorry, summarising failed'
  }

  async post(
    shared: SharedStore,
    _: unknown,
    execRes: string,
  ): Promise<string | undefined> {
    // Store the summary in shared
    shared.summary = execRes
    return 'next'
  }
}
