# Project ideas

## The "Weekend Warrior" (Itinerary Planner)

Archetype: Planning / Aggregation
Goal: A travel agent that plans a 2-day trip based on a vague vibe (e.g., "Cyberpunk Tokyo" or "Cozy rainy London") using live event data.

Why it works: Introduces Clustering. The agent finds many items and must group them logically (Morning/Afternoon/Night).

### The Workflow:

Scout Node (Search): Searches for "events in [City] this weekend" and "best [Vibe] spots in [City]".

Filter Node (Batch): Processes the raw search results to remove closed venues or irrelevant listicles.

Scheduler Node (Reasoning):

Spatial Logic: Groups locations that are close to each other.

Temporal Logic: Puts coffee spots in the AM and bars in the PM.

Itinerary Node: formatted output: "Saturday Morning: Grab coffee at..."


## The "YouTube/Podcast Repurposer"

Archetype: Content Creation / Chain
Goal: Take a transcript (like the one from this workshop) and turn it into three distinct pieces of content: A Tweet Thread, a Blog Post, and a LinkedIn Summary.

Why it works: Teaches Task Decomposition. You can't just ask for all three at once; you get better results chaining them.

### The Workflow:

Analyzer Node: Extracts the 3 main "Key Takeaways" from the transcript.

Tweet Node: Takes the 3 takeaways and writes a 5-tweet thread.

Blog Node: Takes the transcript + takeaways and writes a 500-word article.

LinkedIn Node: Takes the Blog Post (from the previous step) and summarizes it into a professional update.

## The "Virtual Board Member" (SME Agent)

Archetype: Conversational / RAG
Goal: Build an agent that answers business questions in the specific style and knowledge of a famous figure (e.g., Paul Graham, Alex Hormozi, Steve Jobs).

Why it works: It’s fun, relatable, and teaches the basics of Retrieval Augmented Generation (RAG) and "Persona" prompting.

### The Workflow:

Ingest Node: Loads a text file (e.g., "essays.txt") and chunks it into the Shared Store.

Retrieval Node: Takes a user query, finds the most relevant chunk from the store (simple string matching or basic cosine similarity if using embeddings).

Persona Node: A Decide node that synthesizes an answer using the retrieved chunk and a strict style prompt ("You are Paul Graham, answer concisely, use the word 'schlep'").

Extension: Add a loop so you can have a back-and-forth debate with the bot.

##  The "Debate Club" (Multi-Agent Simulation)

Archetype: Multi-Agent / Loop
Goal: Create two distinct agents (e.g., "The Optimist" and "The Pessimist") who debate a topic for a set number of turns without human intervention.

Why it works: Introduces the concept of Autonomous Loops and multiple personas interacting via the Shared Store.

### The Workflow:

Topic Node: Sets the initial topic (e.g., "Is AI good for humanity?").

Agent A (Optimist): Reads the last message, generates a positive counter-argument, and appends to history.

Agent B (Pessimist): Reads Agent A's argument, generates a negative rebuttal, and appends to history.

Referee Node: Checks if turn_count > 5. If yes, summarizes the debate and ends. If no, loops back to Agent A.

##  The "Deal Sniper" (Product Comparison)

Archetype: Shopping / Comparison
Goal: The user wants a specific product (e.g., "Noise cancelling headphones under $200"). The agent finds the top 3 contenders and argues for the best one.

Why it works: Great for Comparative Reasoning. The agent isn't just finding one answer; it's weighing options.

### The Workflow:

Hunter Node (Search): Searches for "best [Product] under [Price] 2024 reviews".

Spec Extraction Node: Identifies 3 top models from the search results.

Deep Dive Node (Loop): Loops through the 3 models, performing a specific search for each ("Model X vs Model Y", "Model Z battery life issues").

Recommendation Node: Outputs a comparison table and a "Winner" with a specific reason ("Buy the Anker Q45 because it has better battery life than the Sony...").

## The "Merchant Onboarding" Enricher

Archetype: Sales / Lead Gen
Goal: A Sales Rep inputs a naked domain (e.g., cool-shoes.co.uk). The agent builds a full dossier: Industry, Estimated Revenue, Tech Stack, and Current Reputation.

The Use Case: Pre-call prep for Sales Reps to pitch Trustpilot subscriptions.

### The Workflow:

Profiler Node (Search): Searches for the company's LinkedIn (Employee count), About Us page (Mission), and news mentions.

Tech Spotter Node (Search): Searches "cool-shoes.co.uk shopify" or "built with" to guess their e-commerce platform.

Pitch Node: Synthesizes a "Why Trustpilot?" pitch.

Example: "Since you are on Shopify and have 50 employees, you likely struggle with X..."