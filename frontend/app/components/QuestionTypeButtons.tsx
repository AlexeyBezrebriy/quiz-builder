import buttonStyles from '../styles/buttons.module.css'
import { QuestionType } from '../types'

interface QuestionTypeButtonsProps {
  onAddQuestion: (type: QuestionType) => void
}

export const QuestionTypeButtons = ({ onAddQuestion }: QuestionTypeButtonsProps) => {
  return (
    <div className={buttonStyles.buttonGroup}>
      <button
        type='button'
        onClick={() => onAddQuestion('multiple-choice')}
        className={`${buttonStyles.button} ${buttonStyles.buttonGreen}`}
      >
        + Multiple Choice
      </button>
      <button
        type='button'
        onClick={() => onAddQuestion('true-false')}
        className={`${buttonStyles.button} ${buttonStyles.buttonBlue}`}
      >
        + True/False
      </button>
      <button
        type='button'
        onClick={() => onAddQuestion('short-answer')}
        className={`${buttonStyles.button} ${buttonStyles.buttonPurple}`}
      >
        + Short Answer
      </button>
    </div>
  )
}
