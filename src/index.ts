import 'dotenv/config'
import { SummariseFileNode } from './nodes'
import { SharedStore } from './types'

// Example main function
async function main(): Promise<void> {
  const shared: SharedStore = {
    text: 'PocketFlow is a powerful framework for building AI-driven workflows. It allows developers to create complex flows by connecting various nodes that perform specific tasks. With PocketFlow, you can easily integrate large language models, manage shared state, and orchestrate multi-step processes to automate tasks and enhance applications.',
  }

  const summariseNode = new SummariseFileNode()

  await summariseNode.run(shared)

  console.log('Summary:', shared.summary)
}

// Run the main function
main().catch(console.error)
