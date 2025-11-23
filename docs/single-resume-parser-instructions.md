# Resume Parser

## Goal
Build a resume parser that extracts structured data (name, email, experience) from a resume using an LLM.

## What You'll Build
A `ResumeParserNode` that:
1. Takes resume text as input
2. Uses an LLM to extract structured information
3. Outputs JSON with name, email, and experience

## Your Task

### Step 1: Create the Node
In `src/nodes.ts`, create a class called `ResumeParserNode` that extends `Node<SharedStore>`.

**Hints:**
- Import `Node` from `'pocketflow'`
- Import `callLlm` from `'./utils/callLlm'`
- Import types from `'./types'`

### Step 2: Implement prep()
Return the resume text from shared state.

**Hints:**
- Access `shared.resume_text`

### Step 3: Implement exec()
This is where the magic happens!

**Your mission:**
- Create a prompt that asks the LLM to extract name, email, and experience as JSON
- Call `callLlm(prompt)` to get a response
- Parse the JSON from the response (the LLM might wrap it in code blocks)
- Validate the result has the required fields
- Return the parsed data

**Hints:**
- Ask for JSON output in your prompt
- Show an example in the prompt
- Use `JSON.parse()` to parse the response
- Handle code blocks: check for \`\`\`json or \`\`\`
- Throw errors if required fields are missing

### Step 4: Implement post()
Store the result and display it.

**Your tasks:**
- Save the result to `shared.structured_data`
- Print the result to the console

### Step 5: Wire It Up in index.ts
Create the flow and run it.

**Your tasks:**
- Import `Flow` from `'pocketflow'`
- Load the resume text from `resume.txt`
- Create a `shared` object with `resume_text`
- Create a `ResumeParserNode` instance
- Create a `Flow` with the node
- Run the flow with `flow.run(shared)`

**Hints:**
- Use `readFileSync` and `join` from Node.js
- The file is at `join(__dirname, 'resume.txt')`

## Test It!

```bash
npm run dev
```

You should see structured data extracted from the resume!

## Resources
- `src/resume.txt` - Sample resume to parse
- `src/types.ts` - Type definitions (already set up)
- `src/utils/callLlm.ts` - LLM helper function (already set up)
- `pocketflow-reference.ts` - PocketFlow source code for reference

