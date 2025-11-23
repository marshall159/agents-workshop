export interface Experience {
  title: string
  company: string
}

export interface StructuredResumeData {
  name: string
  email: string
  experience: Experience[]
}

export interface SharedStore {
  resume_text?: string
  structured_data?: StructuredResumeData
}
