import 'dotenv/config'
import { Flow } from 'pocketflow'
import {
  DecideActionNode,
  SearchWebNode,
  AnswerQuestionNode,
} from './nodes'
import { SharedStore } from './types'

async function main(): Promise<void> {
  const question = 'Who won the Nobel Prize in Physics 2024?'

  console.log(`🤔 Processing question: ${question}\n`)

  // TODO: Create the three nodes
  // TODO: Connect them with .on() for conditional branching
  // TODO: Create a Flow and run it
  // TODO: Display the final answer
}

main().catch(console.error)
