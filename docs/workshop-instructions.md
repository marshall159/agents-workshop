# Resume Parser Workshop

## Goal
Convert the single `ResumeParserNode` to process multiple resumes using `BatchNode`.

## Current Setup
- `ResumeParserNode` extends `Node` - processes ONE resume
- `src/resume.txt`, `src/resume2.txt`, `src/resume3.txt` - three sample resumes

## Your Task

### Step 1: Update the Node Class
Change `ResumeParserNode` to extend `BatchNode` instead of `Node`:

```typescript
import { BatchNode } from 'pocketflow'

export class ResumeParserNode extends BatchNode<SharedStore> {
  // ...
}
```

### Step 2: Update prep() to Return an Array
Instead of returning a single resume string, return an array of resume strings:

```typescript
async prep(shared: SharedStore): Promise<string[]> {
  return shared.resume_texts || []  // Note: plural!
}
```

### Step 3: Keep exec() the Same
The `exec()` method still processes ONE resume at a time - BatchNode handles the looping!

```typescript
async exec(resume_text: string): Promise<StructuredResumeData> {
  // Same implementation - processes ONE resume
}
```

### Step 4: Update post() to Handle Arrays

### Step 5: Update Types
Add the new fields to `SharedStore`:

### Step 6: Update index.ts
Load all three resumes:

```typescript
const resumeTexts = [
  readFileSync(join(__dirname, 'resume.txt'), 'utf-8'),
  readFileSync(join(__dirname, 'resume2.txt'), 'utf-8'),
  readFileSync(join(__dirname, 'resume3.txt'), 'utf-8'),
]

const shared: SharedStore = {
  resume_texts: resumeTexts,
}
```

## Key Concept
**BatchNode automatically loops through your prep() array and calls exec() for each item, then collects all results for post().**

You write the same `exec()` logic - BatchNode handles the rest!

