import { Node } from 'pocketflow'
import { callLlm } from './utils/callLlm'
import { SharedStore } from './types'
import PromptSync from 'prompt-sync'

const prompt = PromptSync()

export class ChatNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<any> {
    // Initialize messages if this is the first run
    if (!shared.messages) {
      shared.messages = []
      console.log("Welcome to the chat! Type 'exit' to end the conversation.")
    }

    // Get user input
    const userInput = prompt('\nYou: ') || ''

    // Check if user wants to exit
    if (userInput.toLowerCase() === 'exit') {
      return null
    }

    // Add user message to history
    shared.messages.push({ role: 'user', content: userInput })

    // Return all messages for the LLM
    return shared.messages
  }

  async exec(messages: any): Promise<string | null> {
    if (messages === null) {
      return null
    }

    // Call LLM with the entire conversation history
    const response = await callLlm(messages)
    return response
  }

  async post(
    shared: SharedStore,
    prepRes: any,
    execRes: string | null,
  ): Promise<string | undefined> {
    if (prepRes === null || execRes === null) {
      console.log('\nGoodbye!')
      return // End the conversation
    }

    // Print the assistant's response
    console.log(`\nAssistant: ${execRes}`)

    // Add assistant message to history
    shared.messages?.push({ role: 'assistant', content: execRes })

    // Loop back to continue the conversation
    return 'continue'
  }
}
