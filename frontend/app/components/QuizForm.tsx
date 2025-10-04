'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm } from 'react-hook-form'
import { QuizFormData, quizSchema } from '../schemas/quizSchema'
import buttonStyles from '../styles/buttons.module.css'
import formStyles from '../styles/forms.module.css'
import questionStyles from '../styles/questions.module.css'
import detailStyles from '../styles/quiz-detail.module.css'
import { QuestionType } from '../types'
import { ErrorMessage } from './ErrorMessage'
import { QuestionTypeButtons } from './QuestionTypeButtons'
import { QuestionsList } from './QuestionsList'

interface QuizFormProps {
  onSaveQuiz: (data: QuizFormData) => void
}

export default function QuizForm({ onSaveQuiz }: QuizFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    watch,
  } = useForm<QuizFormData>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      title: '',
      description: '',
      questions: [],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'questions',
  })

  const addQuestion = (type: QuestionType) => {
    append({
      id: Date.now(),
      type,
      question: '',
      options:
        type === 'multiple-choice'
          ? ['', '', '', '']
          : type === 'true-false'
          ? ['True', 'False']
          : [],
      correctAnswer: type === 'multiple-choice' ? [] : '',
    })
  }

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const currentOptions = watch(`questions.${questionIndex}.options`)
    const newOptions = [...currentOptions]
    newOptions[optionIndex] = value
    setValue(`questions.${questionIndex}.options`, newOptions)
  }

  const toggleCorrectAnswer = (questionIndex: number, optionIndex: number) => {
    const currentAnswer = watch(`questions.${questionIndex}.correctAnswer`)
    const currentAnswers = Array.isArray(currentAnswer) ? currentAnswer : []

    const newAnswers = currentAnswers.includes(optionIndex)
      ? currentAnswers.filter((i) => i !== optionIndex)
      : [...currentAnswers, optionIndex].sort((a, b) => a - b)

    setValue(`questions.${questionIndex}.correctAnswer`, newAnswers)
  }

  const onSubmit = (data: QuizFormData) => {
    onSaveQuiz(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={detailStyles.card}>
      <h2 className={detailStyles.cardTitle}>Create New Quiz</h2>

      <div className={formStyles.formGroup}>
        <label htmlFor='title' className={formStyles.formLabel}>
          Quiz Title
        </label>
        <input
          id='title'
          type='text'
          {...register('title')}
          className={formStyles.formInput}
          placeholder='Enter quiz title'
        />
        <ErrorMessage message={errors.title?.message} />
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor='description' className={formStyles.formLabel}>
          Description
        </label>
        <textarea
          id='description'
          {...register('description')}
          className={formStyles.formTextarea}
          rows={3}
          placeholder='Enter quiz description'
        />
        <ErrorMessage message={errors.description?.message} />
      </div>

      <div className={formStyles.formGroup}>
        <h3 className={questionStyles.subheading}>Questions</h3>
        <QuestionTypeButtons onAddQuestion={addQuestion} />

        {errors.questions && typeof errors.questions.message === 'string' && (
          <ErrorMessage message={errors.questions.message} />
        )}

        <QuestionsList
          fields={fields}
          register={register}
          watch={watch}
          errors={errors}
          onRemove={remove}
          onToggleCorrectAnswer={toggleCorrectAnswer}
          onUpdateOption={updateOption}
        />
      </div>

      <button
        type='submit'
        className={`${buttonStyles.button} ${buttonStyles.buttonPrimary} ${buttonStyles.buttonFullWidth}`}
      >
        Save Quiz
      </button>
    </form>
  )
}
