import formStyles from '../styles/forms.module.css'

interface ErrorMessageProps {
  message?: string
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  if (!message) return null

  return <span className={formStyles.errorMessage}>{message}</span>
}
