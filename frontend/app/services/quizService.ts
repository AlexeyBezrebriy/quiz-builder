import { NewQuizInput } from '../types'

const API_BASE_URL = 'http://localhost:3000'

export const quizService = {
  getAllQuizzes: async () => {
    const response = await fetch(`${API_BASE_URL}/quizzes`)
    if (!response.ok) throw new Error('Failed to fetch quizzes')
    return response.json()
  },

  getQuizById: async (id: number) => {
    const response = await fetch(`${API_BASE_URL}/quizzes/${id}`)
    if (!response.ok) throw new Error('Failed to fetch quiz details')
    return response.json()
  },

  createQuiz: async (quiz: NewQuizInput) => {
    const response = await fetch(`${API_BASE_URL}/quizzes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(quiz),
    })
    if (!response.ok) throw new Error('Failed to create quiz')
    return response.json()
  },

  deleteQuiz: async (id: number) => {
    const response = await fetch(`${API_BASE_URL}/quizzes/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete quiz')
  },
}
