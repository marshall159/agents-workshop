# Article Generation Workflow

## Goal
Build a 3-node workflow that generates a complete article from a topic.

## The Pipeline
```
Topic → Generate Outline → Write Content (Batch) → Apply Style → Final Article
```

## The Challenge

Create three nodes that work together:

1. **GenerateOutlineNode** - Creates an outline with 2 sections
2. **WriteContentNode** - Writes content for each section (this is a BatchNode!)
3. **ApplyStyleNode** - Polishes the draft into a final article

## What You Need to Figure Out

### Node 1: Generate Outline
- What should this node extend?
- How do you get the topic from shared state?
- How do you ask the LLM for structured output?
- Where do you store the sections for the next node?

### Node 2: Write Content (BatchNode!)
- Remember: BatchNode processes multiple items
- What array should `prep()` return?
- What does `exec()` receive? (Hint: ONE item at a time)
- What does `post()` receive? (Hint: ALL the results)
- How do you combine sections and content into a draft?

### Node 3: Apply Style  
- Where does the draft come from?
- What instructions do you give the LLM?
- Where does the final article go?

### Putting It Together
- How do you chain nodes in sequence?
- How do you create a Flow?
- What topic will you use?

## Key Reminders

**Node Lifecycle:** prep → exec → post

**BatchNode Special Behavior:**
- `prep()` returns an array
- `exec()` processes ONE item from that array
- `post()` receives an array of ALL results

**Node Chaining:**
```typescript
firstNode.next(secondNode).next(thirdNode)
```

Good luck! 🚀
