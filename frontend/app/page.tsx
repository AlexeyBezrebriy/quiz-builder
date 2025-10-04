'use client'
import { List, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import QuizDetail from './components/QuizDetail'
import QuizForm from './components/QuizForm'
import QuizList from './components/QuizList'
import { QuizFormData } from './schemas/quizSchema'
import { quizService } from './services/quizService'
import formStyles from './styles/forms.module.css'
import layoutStyles from './styles/layout.module.css'
import navStyles from './styles/navigation.module.css'
import utilStyles from './styles/utilities.module.css'
import { NewQuizInput, Quiz, View } from './types'

export default function Home() {
  const [view, setView] = useState<View>('list')
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadQuizzes()
  }, [])

  const loadQuizzes = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await quizService.getAllQuizzes()
      setQuizzes(data)
    } catch (err) {
      setError('Failed to load quizzes')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const saveQuiz = async (data: QuizFormData): Promise<void> => {
    try {
      setLoading(true)
      setError(null)

      const quizToSave: NewQuizInput = {
        title: data.title,
        description: data.description,
        questions: data.questions.map(({ id, ...rest }) => rest),
      }

      await quizService.createQuiz(quizToSave)
      await loadQuizzes()
      setView('list')
    } catch (err) {
      setError('Failed to save quiz')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const viewQuizDetail = async (quiz: Quiz): Promise<void> => {
    try {
      setLoading(true)
      setError(null)
      const fullQuiz = await quizService.getQuizById(quiz.id)
      setCurrentQuiz(fullQuiz)
      setView('detail')
    } catch (err) {
      setError('Failed to load quiz details')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const deleteQuiz = async (id: number): Promise<void> => {
    if (!confirm('Are you sure you want to delete this quiz?')) return

    try {
      setLoading(true)
      setError(null)
      await quizService.deleteQuiz(id)
      await loadQuizzes()
    } catch (err) {
      setError('Failed to delete quiz')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={layoutStyles.container}>
      <div className={layoutStyles.mainContent}>
        <header className={layoutStyles.header}>
          <h1 className={layoutStyles.headerTitle}>Quiz Builder</h1>
          <p className={layoutStyles.headerDescription}>Create and manage custom quizzes</p>
        </header>

        <nav className={navStyles.nav}>
          <button
            onClick={() => setView('list')}
            className={`${navStyles.navButton} ${view === 'list' ? navStyles.navButtonActive : ''}`}
          >
            <List size={20} />
            All Quizzes
          </button>
          <button
            onClick={() => setView('create')}
            className={`${navStyles.navButton} ${
              view === 'create' ? navStyles.navButtonActive : ''
            }`}
          >
            <Plus size={20} />
            Create Quiz
          </button>
        </nav>

        {error && <div className={formStyles.errorBox}>{error}</div>}

        {loading && <div className={utilStyles.loading}>Loading...</div>}

        {!loading && view === 'list' && (
          <QuizList quizzes={quizzes} onViewDetail={viewQuizDetail} onDeleteQuiz={deleteQuiz} />
        )}

        {view === 'create' && <QuizForm onSaveQuiz={saveQuiz} />}

        {view === 'detail' && currentQuiz && (
          <QuizDetail quiz={currentQuiz} onBack={() => setView('list')} />
        )}
      </div>
    </div>
  )
}
