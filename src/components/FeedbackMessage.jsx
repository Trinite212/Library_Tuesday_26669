function FeedbackMessage({ children, variant = 'info', role = 'status' }) {
  if (!children) return null

  return (
    <p className={`feedback feedback-${variant}`} role={role}>
      {children}
    </p>
  )
}

export default FeedbackMessage
