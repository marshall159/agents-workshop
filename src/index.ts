import 'dotenv/config'
import { Flow } from 'pocketflow'
import {
  DecideActionNode,
  SearchWebNode,
  AnswerQuestionNode,
} from './nodes'
import { SharedStore } from './types'

async function main(): Promise<void> {
  // Get question from command line or use default
  const args = process.argv.slice(2)
  const question =
    args.find((arg) => arg.startsWith('--'))?.substring(2) ||
    'Who won the Nobel Prize in Physics 2024?'

  console.log(`🤔 Processing question: ${question}\n`)

  // Create the agent nodes
  const decideNode = new DecideActionNode()
  const searchNode = new SearchWebNode()
  const answerNode = new AnswerQuestionNode()

  // Connect the nodes with conditional branching
  decideNode.on('search', searchNode) // If decide returns 'search', go to search
  decideNode.on('answer', answerNode) // If decide returns 'answer', go to answer
  searchNode.on('decide', decideNode) // After search, go back to decide

  // Create the flow starting with the decision node
  const flow = new Flow(decideNode)

  // Run the agent
  const shared: SharedStore = { question }
  await flow.run(shared)

  console.log('\n🎯 Final Answer:')
  console.log(shared.answer || 'No answer found')
}

main().catch(console.error)
