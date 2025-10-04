import { FieldErrors, UseFormRegister } from 'react-hook-form'
import { QuizFormData } from '../schemas/quizSchema'
import formStyles from '../styles/forms.module.css'
import questionStyles from '../styles/questions.module.css'
import { ErrorMessage } from './ErrorMessage'

interface TrueFalseQuestionProps {
  questionIndex: number
  register: UseFormRegister<QuizFormData>
  errors?: FieldErrors<QuizFormData['questions'][0]>
}

export const TrueFalseQuestion = ({ questionIndex, register, errors }: TrueFalseQuestionProps) => {
  return (
    <div className={questionStyles.trueFalseContainer}>
      <label className={questionStyles.trueFalseLabel}>
        <input
          type='radio'
          value={0}
          {...register(`questions.${questionIndex}.correctAnswer`, {
            setValueAs: (v) => parseInt(v),
          })}
          className={formStyles.inputRadio}
        />
        <span>True (Correct Answer)</span>
      </label>
      <label className={questionStyles.trueFalseLabel}>
        <input
          type='radio'
          value={1}
          {...register(`questions.${questionIndex}.correctAnswer`, {
            setValueAs: (v) => parseInt(v),
          })}
          className={formStyles.inputRadio}
        />
        <span>False (Correct Answer)</span>
      </label>
      <ErrorMessage message={errors?.correctAnswer?.message} />
    </div>
  )
}
