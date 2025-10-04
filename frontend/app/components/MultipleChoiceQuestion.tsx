import { FieldErrors } from 'react-hook-form'
import { QuizFormData } from '../schemas/quizSchema'
import formStyles from '../styles/forms.module.css'
import questionStyles from '../styles/questions.module.css'
import utilStyles from '../styles/utilities.module.css'
import { ErrorMessage } from './ErrorMessage'

interface MultipleChoiceQuestionProps {
  questionIndex: number
  options: string[]
  correctAnswer: number[]
  errors?: FieldErrors<QuizFormData['questions'][0]>
  onToggleCorrectAnswer: (questionIndex: number, optionIndex: number) => void
  onUpdateOption: (questionIndex: number, optionIndex: number, value: string) => void
}

export const MultipleChoiceQuestion = ({
  questionIndex,
  options,
  correctAnswer,
  errors,
  onToggleCorrectAnswer,
  onUpdateOption,
}: MultipleChoiceQuestionProps) => {
  return (
    <div className={`${utilStyles.flexColumn} ${utilStyles.gap2}`}>
      {options.map((opt, optIdx) => (
        <div key={optIdx} className={questionStyles.optionRow}>
          <input
            type='checkbox'
            checked={correctAnswer.includes(optIdx)}
            onChange={() => onToggleCorrectAnswer(questionIndex, optIdx)}
            className={formStyles.inputCheckbox}
          />
          <input
            type='text'
            value={opt}
            onChange={(e) => onUpdateOption(questionIndex, optIdx, e.target.value)}
            className={`${formStyles.formInput} ${utilStyles.flex1}`}
            placeholder={`Option ${optIdx + 1}`}
          />
        </div>
      ))}
      <ErrorMessage message={errors?.options?.message} />
      <ErrorMessage message={errors?.correctAnswer?.message} />
    </div>
  )
}
