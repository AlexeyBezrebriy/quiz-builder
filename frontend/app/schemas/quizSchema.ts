import { z } from 'zod'

export const questionSchema = z
  .object({
    id: z.number(),
    type: z.enum(['multiple-choice', 'true-false', 'short-answer']),
    question: z.string().min(1, 'Question is required'),
    options: z.array(z.string()),
    correctAnswer: z.union([z.string(), z.number(), z.array(z.number())]),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'multiple-choice') {
      const hasEmptyOptions = data.options.some((opt) => opt.trim() === '')
      if (hasEmptyOptions) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'All options must be filled',
          path: ['options'],
        })
      }
      if (Array.isArray(data.correctAnswer) && data.correctAnswer.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Select at least one correct answer',
          path: ['correctAnswer'],
        })
      }
    }

    if (data.type === 'true-false') {
      const answer =
        typeof data.correctAnswer === 'string' ? parseInt(data.correctAnswer) : data.correctAnswer

      if (answer !== 0 && answer !== 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please select the correct answer',
          path: ['correctAnswer'],
        })
      }
    }

    if (data.type === 'short-answer') {
      if (typeof data.correctAnswer !== 'string' || data.correctAnswer.trim() === '') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Correct answer is required',
          path: ['correctAnswer'],
        })
      }
    }
  })

export const quizSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  description: z.string().min(1, 'Description is required').max(1000, 'Description is too long'),
  questions: z.array(questionSchema).min(1, 'Add at least one question'),
})

export type QuizFormData = z.infer<typeof quizSchema>
