import 'dotenv/config'
import { Flow } from 'pocketflow'
import { ChatNode } from './nodes'
import { SharedStore } from './types'

// Example main function
async function main(): Promise<void> {
  const shared: SharedStore = {}

  // Create the chat node
  

  // Create a self-loop: when the action is 'continue', go back to the same node
  

  // Create the flow with the chat node as the start
  

  // Start the chat
 
}

// Run the main function
main().catch(console.error)
