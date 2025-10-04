import { ArrowLeft } from 'lucide-react'
import buttonStyles from '../styles/buttons.module.css'
import questionStyles from '../styles/questions.module.css'
import detailStyles from '../styles/quiz-detail.module.css'
import { Quiz } from '../types'

interface QuizDetailProps {
  quiz: Quiz
  onBack: () => void
}

export default function QuizDetail({ quiz, onBack }: QuizDetailProps) {
  return (
    <div className={detailStyles.card}>
      <button onClick={onBack} className={buttonStyles.button}>
        <ArrowLeft size={18} />
        Back to List
      </button>

      <div className={detailStyles.detailHeader}>
        <h2 className={detailStyles.detailTitle}>{quiz.title}</h2>
        <p className={detailStyles.detailDescription}>{quiz.description}</p>
      </div>

      <div className={questionStyles.questionsList}>
        {quiz.questions?.map((question, idx) => (
          <div key={idx} className={detailStyles.detailQuestionBox}>
            <h4 className={detailStyles.detailQuestionHeader}>
              Question {idx + 1} ({question.type})
            </h4>
            <p className={detailStyles.detailQuestionText}>{question.question}</p>

            {question.type === 'multiple-choice' && (
              <div className={detailStyles.detailOptions}>
                {question.options.map((option, optIdx) => {
                  const isCorrect =
                    Array.isArray(question.correctAnswer) && question.correctAnswer.includes(optIdx)

                  return (
                    <div
                      key={optIdx}
                      className={`${detailStyles.detailOptionItem} ${
                        isCorrect ? detailStyles.detailOptionItemCorrect : ''
                      }`}
                    >
                      <span
                        className={`${detailStyles.optionBadge} ${
                          isCorrect ? detailStyles.optionBadgeCorrect : ''
                        }`}
                      >
                        {isCorrect ? '✓' : optIdx + 1}
                      </span>
                      <span>{option}</span>
                    </div>
                  )
                })}
              </div>
            )}

            {question.type === 'true-false' && (
              <div className={detailStyles.answerBox}>
                <span className={detailStyles.answerBoxLabel}>Correct Answer:</span>
                <span className={detailStyles.answerBoxValue}>
                  {question.options[question.correctAnswer as number]}
                </span>
              </div>
            )}

            {question.type === 'short-answer' && (
              <div className={detailStyles.answerBox}>
                <span className={detailStyles.answerBoxLabel}>Correct Answer:</span>
                <span className={detailStyles.answerBoxValue}>
                  {question.correctAnswer as string}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
