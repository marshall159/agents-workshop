import 'dotenv/config'
import { Flow } from 'pocketflow'
import { GenerateOutlineNode, WriteContentNode, ApplyStyleNode } from './nodes'
import { SharedStore } from './types'

async function main(): Promise<void> {
  const shared: SharedStore = {
    topic: 'AI safety',
  }

  // Create the workflow nodes
  const outlineNode = new GenerateOutlineNode()
  const writeNode = new WriteContentNode()
  const styleNode = new ApplyStyleNode()

  // Chain them together
  outlineNode.next(writeNode).next(styleNode)

  // Create and run the flow
  const flow = new Flow(outlineNode)
  await flow.run(shared)

  console.log('\n✅ Article generation complete!')
}

main().catch(console.error)
