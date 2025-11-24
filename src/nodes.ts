import { Node } from 'pocketflow'
import { callLlm, searchWeb } from './utils/callLlm'
import { SharedStore, Decision } from './types'

export class DecideActionNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<[string, string]> {
    // TODO: Get the question and context from shared state
    // Return them as a tuple
    throw new Error('Not implemented')
  }

  async exec(inputs: [string, string]): Promise<Decision> {
    // TODO: Call the LLM to decide whether to search or answer
    // Create a prompt that explains the options and context
    // Parse the JSON response into a Decision object
    throw new Error('Not implemented')
  }

  async post(
    shared: SharedStore,
    _prep_res: [string, string],
    exec_res: Decision,
  ): Promise<string | undefined> {
    // TODO: Store the search_query or answer in shared state
    // Return the action ('search' or 'answer') to route to the next node
    throw new Error('Not implemented')
  }
}

export class SearchWebNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    // TODO: Get the search query from shared state
    throw new Error('Not implemented')
  }

  async exec(search_query: string): Promise<string> {
    // TODO: Call searchWeb() and return the results
    throw new Error('Not implemented')
  }

  async post(
    shared: SharedStore,
    _prep_res: string,
    exec_res: string,
  ): Promise<string | undefined> {
    // TODO: Add the search results to the context in shared state
    // Return 'decide' to go back to the DecideActionNode
    throw new Error('Not implemented')
  }
}

export class AnswerQuestionNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<[string, string]> {
    // TODO: Get the question and context from shared state
    throw new Error('Not implemented')
  }

  async exec(inputs: [string, string]): Promise<string> {
    // TODO: Call the LLM to generate a final answer using the context
    throw new Error('Not implemented')
  }

  async post(
    shared: SharedStore,
    _prep_res: [string, string],
    exec_res: string,
  ): Promise<string | undefined> {
    // TODO: Store the final answer in shared state
    // Return 'done' or undefined to end the flow
    throw new Error('Not implemented')
  }
}
