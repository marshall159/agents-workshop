import 'dotenv/config'
import { Flow } from 'pocketflow'
import { ResumeParserNode } from './nodes'
import { SharedStore } from './types'
import { readFileSync } from 'fs'
import { join } from 'path'

// Example main function
async function main(): Promise<void> {
  const resumeText = readFileSync(join(__dirname, 'resume.txt'), 'utf-8')
  
  const shared: SharedStore = {
    resume_text: resumeText,
  }

  const parserNode = new ResumeParserNode()
  const flow = new Flow(parserNode)

  await flow.run(shared)

  console.log('Parsed Data:', shared.structured_data)
}

// Run the main function
main().catch(console.error)
