import 'dotenv/config'
import { Flow } from 'pocketflow'
import { ChatNode } from './nodes'
import { SharedStore } from './types'

// Example main function
async function main(): Promise<void> {
  const shared: SharedStore = {}

  // Create the chat node
  const chatNode = new ChatNode()

  // Create a self-loop: when the action is 'continue', go back to the same node
  chatNode.on('continue', chatNode)

  // Create the flow with the chat node as the start
  const flow = new Flow<SharedStore>(chatNode)

  // Start the chat
  await flow.run(shared)
}

// Run the main function
main().catch(console.error)
