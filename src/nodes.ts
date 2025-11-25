import { Node } from 'pocketflow'
import { callLlm } from './utils/callLlm'
import { SharedStore } from './types'
import PromptSync from 'prompt-sync'

const prompt = PromptSync()

export class ChatNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<any> {
    // Initialize messages if this is the first run
   

    // Get user input

    // Check if user wants to exit
   

    // Add user message to history
  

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

    // Print the assistant's response
    console.log(`\nAssistant: ${execRes}`)

    // Add assistant message to history

    // Loop back to continue the conversation
    return 'continue'
  }
}
