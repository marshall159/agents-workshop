import 'dotenv/config'
import { SentimentAnalyserNode } from './nodes'
import { SharedStore } from './types'

// Example main function
async function main(): Promise<void> {
  const shared: SharedStore = {
    review: 'The product arrived quickly, but the color was wrong and the quality feels cheap.',
  }

  const sentimentNode = new SentimentAnalyserNode()

  await sentimentNode.run(shared)

  console.log('Review:', shared.review)
  console.log('Sentiment:', shared.sentiment)
}

// Run the main function
main().catch(console.error)
