import 'dotenv/config'
import { Flow } from 'pocketflow'
import { GenerateOutlineNode, WriteContentNode, ApplyStyleNode } from './nodes'
import { SharedStore } from './types'

async function main(): Promise<void> {
  const shared: SharedStore = {
    topic: 'AI safety',
  }

  // Create the workflow nodes
 

  // Chain them together

  // Create and run the flow
  

  console.log('\n✅ Article generation complete!')
}

main().catch(console.error)
