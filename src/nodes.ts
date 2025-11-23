import { Node } from 'pocketflow'
import { callLlm } from './utils/callLlm'
import { SharedStore, StructuredResumeData } from './types'

export class ResumeParserNode extends Node<SharedStore> {
  async prep(shared: SharedStore): Promise<string> {
    return shared.resume_text || ''
  }

  async exec(resume_text: string): Promise<StructuredResumeData> {
    const prompt = `Extract information from the resume and output ONLY valid JSON.

Resume:
${resume_text}

Output a JSON object with:
- name: full name (string)
- email: email address (string)
- experience: array of objects with "title" and "company"

Example:
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "experience": [
    {"title": "Manager", "company": "Corp A"},
    {"title": "Assistant", "company": "Corp B"}
  ]
}

Output only the JSON object:`

    const response = await callLlm(prompt)
    
    // Extract JSON from response (handles code blocks)
    let jsonStr = response.trim()
    if (jsonStr.includes('```json')) {
      jsonStr = jsonStr.split('```json')[1].split('```')[0].trim()
    } else if (jsonStr.includes('```')) {
      jsonStr = jsonStr.split('```')[1].split('```')[0].trim()
    }
    
    const result = JSON.parse(jsonStr) as StructuredResumeData

    // Validation
    if (!result.name) throw new Error("Missing 'name'")
    if (!result.email) throw new Error("Missing 'email'")
    if (!Array.isArray(result.experience)) throw new Error("'experience' must be an array")
    
    return result
  }

  async post(
    shared: SharedStore,
    _prep_res: string,
    exec_res: StructuredResumeData,
  ): Promise<string | undefined> {
    shared.structured_data = exec_res

    console.log('\n=== STRUCTURED RESUME DATA ===\n')
    console.log(JSON.stringify(exec_res, null, 2))
    console.log('\n================================\n')
    console.log('✅ Extracted resume information.')
    
    return undefined
  }
}
