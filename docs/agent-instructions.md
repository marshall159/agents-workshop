# Research Agent Workshop

## Goal
Build an autonomous agent that can search the web and answer questions using a loop-based workflow.

## The Agent Pattern
```
          ┌─────────────┐
          │   Decide    │ ◄──┐
          └─────────────┘    │
               /    \         │
         search    answer     │
            /          \      │
    ┌──────────┐   ┌────────┐│
    │  Search  │   │ Answer ││
    └──────────┘   └────────┘│
         │                    │
      decide ──────────────────┘
```

The agent loops between deciding and searching until it has enough information to answer.

## What You'll Build

### Three Nodes with Conditional Flow

**DecideActionNode** - The brain of the agent
- Analyzes the question and available context
- Decides whether to search for more info or answer the question
- Returns `'search'` or `'answer'` to route to the correct node

**SearchWebNode** - The researcher
- Searches the web using Brave Search API
- Adds results to the context
- Returns `'decide'` to loop back to the decision node

**AnswerQuestionNode** - The writer
- Generates a final answer using all gathered context
- Ends the flow

## Key Concepts You'll Apply

### Conditional Branching
Unlike `.next()` which always goes to the same node, use `.on(action, node)`:

```typescript
decideNode.on('search', searchNode)  // If returns 'search'
decideNode.on('answer', answerNode)  // If returns 'answer'
```

### Loops
A node can point back to a previous node:

```typescript
searchNode.on('decide', decideNode)  // Loop back!
```

## Your Tasks

### 1. Implement DecideActionNode

**prep()**: Return the question and context as a tuple `[question, context]`

**exec()**: 
- Create a prompt explaining the two actions (search or answer)
- Ask the LLM to decide what to do next
- Request JSON output with the Decision structure
- Parse and return the Decision object

**post()**:
- If action is 'search': store `search_query` in shared state
- If action is 'answer': store the answer in `context`
- Return the action string to route to the correct node

### 2. Implement SearchWebNode

**prep()**: Return the search query from shared state

**exec()**: Call `searchWeb(query)` and return the results

**post()**:
- Append the search results to `shared.context`
- Format: `"SEARCH: <query>\nRESULTS: <results>"`
- Return `'decide'` to loop back to the decision node

### 3. Implement AnswerQuestionNode

**prep()**: Return question and context as a tuple

**exec()**:
- Create a prompt asking the LLM to answer using the research
- Return the generated answer

**post()**:
- Store the final answer in `shared.answer`
- Return `undefined` or `'done'` to end the flow

### 4. Wire It Up in index.ts

- Create instances of all three nodes
- Connect them with `.on()` for conditional routing
- Create a Flow starting with DecideActionNode
- Run it with a SharedStore containing the question
- Display the final answer

## Environment Setup

Add to `.env`:
```
OPENAI_API_KEY=your_openai_key
BRAVE_API_KEY=your_brave_search_key
```

## Test It

```bash
npm run dev
```

The agent should:
1. 🤔 Decide it needs more information
2. 🔍 Search the web
3. 📚 Analyze results
4. 🤔 Decide if it needs more searches or can answer
5. ✍️ Generate final answer
6. ✅ Complete

## Tips
- The LLM prompt is critical - be clear about the JSON format
- Use `console.log()` to track the agent's decision process
- The agent might search multiple times before answering
- Check `pocketflow-reference.ts` for how `.on()` routing works

## Advanced Challenge

Once it works, try:
- Adding command line argument support for the question
- Adding a maximum number of searches before forcing an answer
- Having the agent explain its reasoning at each step
- Implementing better context management (summarizing previous searches)

Good luck building your first autonomous agent! 🚀
