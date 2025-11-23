import { Node, BatchNode } from 'pocketflow'
import { callLlm } from './utils/callLlm'
import { SharedStore } from './types'

export class GenerateOutlineNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    return shared.topic || ''
  }

  async exec(topic: string): Promise<{ sections: string[] }> {
    const prompt = `Create a simple outline for an article about ${topic}.
Include at most 2 main sections (no subsections).

Output ONLY valid JSON in this format:
{
  "sections": [
    "First section",
    "Second section"
  ]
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

    const result = JSON.parse(jsonStr) as { sections: string[] }
    return result
  }

  async post(
    shared: SharedStore,
    _prep_res: string,
    exec_res: { sections: string[] },
  ): Promise<string | undefined> {
    // Store sections
    shared.sections = exec_res.sections

    // Format for display
    const formatted_outline = exec_res.sections
      .map((section, i) => `${i + 1}. ${section}`)
      .join('\n')
    shared.outline = formatted_outline

    console.log('\n===== GENERATED OUTLINE =====\n')
    console.log(formatted_outline)
    console.log('\n=============================\n')

    return 'default'
  }
}

export class WriteContentNode extends BatchNode<SharedStore> {
  private sections: string[] = []

  async prep(shared: SharedStore): Promise<string[]> {
    // Store sections for progress tracking
    this.sections = shared.sections || []
    return this.sections
  }

  async exec(section: string): Promise<[string, string]> {
    const prompt = `Write a short paragraph (MAXIMUM 100 WORDS) about this section:

${section}

Requirements:
- Explain the idea in simple, easy-to-understand terms
- Use everyday language, avoiding jargon
- Keep it very concise (no more than  50 words)
- Include one brief example or analogy`

    const content = await callLlm(prompt)

    // Show progress
    const currentIndex = this.sections.indexOf(section)
    const total = this.sections.length
    console.log(`✓ Completed section ${currentIndex + 1}/${total}: ${section}`)

    return [section, content]
  }

  async post(
    shared: SharedStore,
    _prep_res: string[],
    exec_res_list: [string, string][],
  ): Promise<string | undefined> {
    // Build section contents object and draft
    const section_contents: Record<string, string> = {}
    const all_sections_content: string[] = []

    for (const [section, content] of exec_res_list) {
      section_contents[section] = content
      all_sections_content.push(`## ${section}\n\n${content}\n`)
    }

    const draft = all_sections_content.join('\n')

    // Store results
    shared.section_contents = section_contents
    shared.draft = draft

    console.log('\n===== SECTION CONTENTS =====\n')
    for (const [section, content] of Object.entries(section_contents)) {
      console.log(`--- ${section} ---`)
      console.log(content)
      console.log()
    }
    console.log('===========================\n')

    return 'default'
  }
}

export class ApplyStyleNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    return shared.draft || ''
  }

  async exec(draft: string): Promise<string> {
    const prompt = `Rewrite the following draft in a conversational, engaging style:

${draft}

Make it:
- Conversational and warm in tone
- Include rhetorical questions that engage the reader
- Add analogies and metaphors where appropriate
- Include a strong opening and conclusion`

    return await callLlm(prompt)
  }

  async post(
    shared: SharedStore,
    _prep_res: string,
    exec_res: string,
  ): Promise<string | undefined> {
    shared.final_article = exec_res

    console.log('\n===== FINAL ARTICLE =====\n')
    console.log(exec_res)
    console.log('\n========================\n')

    return 'default'
  }
}
