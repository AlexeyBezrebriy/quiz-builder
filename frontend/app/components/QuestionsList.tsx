import { FieldErrors, UseFormRegister, UseFormWatch } from 'react-hook-form'
import { QuizFormData } from '../schemas/quizSchema'
import questionStyles from '../styles/questions.module.css'
import { QuestionItem } from './QuestionItem'

interface QuestionsListProps {
  fields: Array<{ id: string }>
  register: UseFormRegister<QuizFormData>
  watch: UseFormWatch<QuizFormData>
  errors?: FieldErrors<QuizFormData>
  onRemove: (index: number) => void
  onToggleCorrectAnswer: (questionIndex: number, optionIndex: number) => void
  onUpdateOption: (questionIndex: number, optionIndex: number, value: string) => void
}

export const QuestionsList = ({
  fields,
  register,
  watch,
  errors,
  onRemove,
  onToggleCorrectAnswer,
  onUpdateOption,
}: QuestionsListProps) => {
  return (
    <div className={questionStyles.questionsList}>
      {fields.map((field, idx) => {
        const questionType = watch(`questions.${idx}.type`)
        const options = watch(`questions.${idx}.options`)
        const correctAnswer = watch(`questions.${idx}.correctAnswer`)
        const questionErrors = errors?.questions?.[idx]

        return (
          <QuestionItem
            key={field.id}
            index={idx}
            questionType={questionType}
            question={watch(`questions.${idx}.question`)}
            options={options}
            correctAnswer={correctAnswer}
            register={register}
            errors={questionErrors}
            onRemove={onRemove}
            onToggleCorrectAnswer={onToggleCorrectAnswer}
            onUpdateOption={onUpdateOption}
          />
        )
      })}
    </div>
  )
}
