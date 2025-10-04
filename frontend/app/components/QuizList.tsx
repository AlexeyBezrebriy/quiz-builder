import { Eye, Trash2 } from 'lucide-react'
import buttonStyles from '../styles/buttons.module.css'
import listStyles from '../styles/quiz-list.module.css'
import { Quiz } from '../types'

interface QuizListProps {
  quizzes: Quiz[]
  onViewDetail: (quiz: Quiz) => void
  onDeleteQuiz: (id: number) => void
}

export default function QuizList({ quizzes, onViewDetail, onDeleteQuiz }: QuizListProps) {
  if (quizzes.length === 0) {
    return (
      <div className={listStyles.quizListEmpty}>
        <p>No quizzes yet. Create your first quiz to get started!</p>
      </div>
    )
  }

  return (
    <div className={listStyles.quizGrid}>
      {quizzes.map((quiz) => (
        <div key={quiz.id} className={listStyles.quizItem}>
          <h3 className={listStyles.quizItemTitle}>{quiz.title}</h3>
          <p className={listStyles.quizItemDescription}>{quiz.description}</p>
          <div className={listStyles.quizItemFooter}>
            <span className={listStyles.quizItemMeta}>{quiz.questionsCount} questions</span>
            <div className={listStyles.quizItemActions}>
              <button
                onClick={() => onViewDetail(quiz)}
                className={`${buttonStyles.button} ${buttonStyles.buttonSmall} ${buttonStyles.buttonPrimary}`}
              >
                <Eye size={16} />
                View
              </button>
              <button
                onClick={() => onDeleteQuiz(quiz.id)}
                className={`${buttonStyles.button} ${buttonStyles.buttonSmall} ${buttonStyles.buttonDanger}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
