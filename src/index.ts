import 'dotenv/config'
import { Flow } from 'pocketflow'
import { ResumeParserNode } from './nodes'
import { SharedStore } from './types'
import { readFileSync } from 'fs'
import { join } from 'path'

// Example main function
async function main(): Promise<void> {
  // Load all three resumes
  const resumeTexts = [
    readFileSync(join(__dirname, 'resume.txt'), 'utf-8'),
    readFileSync(join(__dirname, 'resume2.txt'), 'utf-8'),
    readFileSync(join(__dirname, 'resume3.txt'), 'utf-8'),
  ]
  
  console.log(`Loaded ${resumeTexts.length} resumes`)
  
  // TODO: Workshop attendees will add SharedStore, Flow, and run the parser here
}

// Run the main function
main().catch(console.error)
