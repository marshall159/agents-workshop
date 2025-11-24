import { Node } from 'pocketflow'
import { callLlm, searchWeb } from './utils/callLlm'
import { SharedStore, Decision } from './types'

export class DecideActionNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<[string, string]> {
    const context = shared.context || 'No previous search'
    const question = shared.question || ''
    return [question, context]
  }

  async exec(inputs: [string, string]): Promise<Decision> {
    const [question, context] = inputs

    console.log('🤔 Agent deciding what to do next...')

    const prompt = `### CONTEXT
You are a research assistant that can search the web.
Question: ${question}
Previous Research: ${context}

### ACTION SPACE
[1] search
  Description: Look up more information on the web
  Parameters:
    - query (str): What to search for

[2] answer
  Description: Answer the question with current knowledge
  Parameters:
    - answer (str): Final answer to the question

## NEXT ACTION
Decide the next action based on the context and available actions.
Return your response in JSON format:

{
  "thinking": "<your step-by-step reasoning process>",
  "action": "search" or "answer",
  "reason": "<why you chose this action>",
  "answer": "<if action is answer>",
  "search_query": "<specific search query if action is search>"
}

Output only the JSON object:`

    const response = await callLlm(prompt)

    // Extract JSON from response
    let jsonStr = response.trim()
    if (jsonStr.includes('```json')) {
      jsonStr = jsonStr.split('```json')[1].split('```')[0].trim()
    } else if (jsonStr.includes('```')) {
      jsonStr = jsonStr.split('```')[1].split('```')[0].trim()
    }

    const decision = JSON.parse(jsonStr) as Decision
    return decision
  }

  async post(
    shared: SharedStore,
    _prep_res: [string, string],
    exec_res: Decision,
  ): Promise<string | undefined> {
    if (exec_res.action === 'search') {
      shared.search_query = exec_res.search_query
      console.log(`🔍 Agent decided to search for: ${exec_res.search_query}`)
    } else {
      shared.context = exec_res.answer
      console.log('💡 Agent decided to answer the question')
    }

    return exec_res.action
  }
}

export class SearchWebNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    return shared.search_query || ''
  }

  async exec(search_query: string): Promise<string> {
    console.log(`🌐 Searching the web for: ${search_query}`)
    const results = await searchWeb(search_query)
    return results
  }

  async post(
    shared: SharedStore,
    _prep_res: string,
    exec_res: string,
  ): Promise<string | undefined> {
    const previous = shared.context || ''
    shared.context =
      previous + '\n\nSEARCH: ' + shared.search_query + '\nRESULTS: ' + exec_res

    console.log('📚 Found information, analyzing results...')

    return 'decide'
  }
}

export class AnswerQuestionNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<[string, string]> {
    return [shared.question || '', shared.context || '']
  }

  async exec(inputs: [string, string]): Promise<string> {
    const [question, context] = inputs

    console.log('✍️ Crafting final answer...')

    const prompt = `### CONTEXT
Based on the following information, answer the question.
Question: ${question}
Research: ${context}

## YOUR ANSWER:
Provide a comprehensive answer using the research results.`

    const answer = await callLlm(prompt)
    return answer
  }

  async post(
    shared: SharedStore,
    _prep_res: [string, string],
    exec_res: string,
  ): Promise<string | undefined> {
    shared.answer = exec_res

    console.log('✅ Answer generated successfully')

    return 'done'
  }
}
