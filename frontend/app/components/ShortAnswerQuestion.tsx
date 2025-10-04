import { FieldErrors, UseFormRegister } from 'react-hook-form'
import { QuizFormData } from '../schemas/quizSchema'
import formStyles from '../styles/forms.module.css'
import { ErrorMessage } from './ErrorMessage'

interface ShortAnswerQuestionProps {
  questionIndex: number
  register: UseFormRegister<QuizFormData>
  errors?: FieldErrors<QuizFormData['questions'][0]>
}

export const ShortAnswerQuestion = ({
  questionIndex,
  register,
  errors,
}: ShortAnswerQuestionProps) => {
  return (
    <>
      <input
        type='text'
        {...register(`questions.${questionIndex}.correctAnswer`)}
        className={formStyles.formInput}
        placeholder='Enter correct answer'
      />
      <ErrorMessage message={errors?.correctAnswer?.message} />
    </>
  )
}
