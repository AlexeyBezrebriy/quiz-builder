export type View = 'list' | 'create' | 'detail'
export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer'

export type Question = {
  id: number
  type: QuestionType
  question: string
  options: string[]
  correctAnswer: string | number | number[]
}

export type QuestionInput = Omit<Question, 'id'>

export type Quiz = {
  id: number
  title: string
  description: string
  questionsCount: number
  questions?: Question[]
}

export type NewQuizInput = {
  title: string
  description: string
  questions: QuestionInput[]
}
