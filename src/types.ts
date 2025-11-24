export interface Decision {
  thinking: string
  action: 'search' | 'answer'
  reason: string
  answer?: string
  search_query?: string
}

export interface SharedStore {
  question?: string
  context?: string
  search_query?: string
  answer?: string
}
