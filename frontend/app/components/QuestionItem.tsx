import { Trash2 } from 'lucide-react'
import { FieldErrors, UseFormRegister } from 'react-hook-form'
import { QuizFormData } from '../schemas/quizSchema'
import formStyles from '../styles/forms.module.css'
import questionStyles from '../styles/questions.module.css'
import { QuestionType } from '../types'
import { ErrorMessage } from './ErrorMessage'
import { MultipleChoiceQuestion } from './MultipleChoiceQuestion'
import { ShortAnswerQuestion } from './ShortAnswerQuestion'
import { TrueFalseQuestion } from './TrueFalseQuestion'

interface QuestionItemProps {
  index: number
  questionType: QuestionType
  question: string
  options: string[]
  correctAnswer: string | number | number[]
  register: UseFormRegister<QuizFormData>
  errors?: FieldErrors<QuizFormData['questions'][0]>
  onRemove: (index: number) => void
  onToggleCorrectAnswer: (questionIndex: number, optionIndex: number) => void
  onUpdateOption: (questionIndex: number, optionIndex: number, value: string) => void
}

export const QuestionItem = ({
  index,
  questionType,
  register,
  errors,
  options,
  correctAnswer,
  onRemove,
  onToggleCorrectAnswer,
  onUpdateOption,
}: QuestionItemProps) => {
  return (
    <div className={questionStyles.questionBox}>
      <div className={questionStyles.questionHeader}>
        <span className={questionStyles.questionLabel}>
          Question {index + 1} ({questionType})
        </span>
        <button
          type='button'
          onClick={() => onRemove(index)}
          className={questionStyles.removeButton}
        >
          <Trash2 size={18} />
        </button>
      </div>

      <input
        type='text'
        {...register(`questions.${index}.question`)}
        className={formStyles.formInput}
        placeholder='Enter question'
      />
      <ErrorMessage message={errors?.question?.message} />

      {questionType === 'multiple-choice' && (
        <MultipleChoiceQuestion
          questionIndex={index}
          options={options}
          correctAnswer={correctAnswer as number[]}
          errors={errors}
          onToggleCorrectAnswer={onToggleCorrectAnswer}
          onUpdateOption={onUpdateOption}
        />
      )}

      {questionType === 'true-false' && (
        <TrueFalseQuestion questionIndex={index} register={register} errors={errors} />
      )}

      {questionType === 'short-answer' && (
        <ShortAnswerQuestion questionIndex={index} register={register} errors={errors} />
      )}
    </div>
  )
}
